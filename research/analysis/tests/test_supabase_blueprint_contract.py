from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[3]
BLUEPRINT = ROOT / "supabase" / "blueprints" / "rhp_secure_study_foundation.sql"
PGTAP = ROOT / "supabase" / "tests" / "rhp_rls_isolation.test.sql"


class SupabaseBlueprintContractTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.sql = BLUEPRINT.read_text(encoding="utf-8")
        cls.tests = PGTAP.read_text(encoding="utf-8")

    def test_research_tables_enable_rls(self):
        tables = [
            "public.rhp_tenants",
            "public.rhp_studies",
            "public.rhp_study_memberships",
            "public.rhp_protocol_releases",
            "public.rhp_protocol_indicator_map",
            "public.rhp_observations",
            "public.rhp_audit_events",
            "rhp_private.rhp_consent_events",
            "rhp_private.rhp_identity_linkage",
        ]
        for table in tables:
            with self.subTest(table=table):
                self.assertRegex(
                    self.sql,
                    rf"alter table {re.escape(table)} enable row level security",
                )

    def test_authorization_helper_is_uid_bound_and_non_exposed(self):
        self.assertIn("create schema if not exists rhp_private", self.sql.lower())
        self.assertRegex(
            self.sql,
            r"current_user_has_study_role\([\s\S]*?security definer\s+set search_path = ''",
        )
        self.assertIn("(select auth.uid())", self.sql)
        self.assertIn("revoke all on schema rhp_private from public, anon, authenticated", self.sql.lower())
        self.assertNotIn("grant usage on schema rhp_private to anon", self.sql.lower())

    def test_observations_are_append_only_for_application_roles(self):
        self.assertIn("grant insert on public.rhp_observations to authenticated", self.sql.lower())
        self.assertNotRegex(
            self.sql.lower(),
            r"grant[^;]*(update|delete)[^;]*public\.rhp_observations",
        )
        self.assertNotRegex(
            self.sql.lower(),
            r"create policy[^;]*on public\.rhp_observations for (update|delete)",
        )

    def test_identity_linkage_has_no_application_table_grant(self):
        self.assertIn("encrypted_payload bytea not null", self.sql.lower())
        self.assertIn("revoke all on rhp_private.rhp_consent_events, rhp_private.rhp_identity_linkage", self.sql.lower())
        self.assertNotRegex(
            self.sql.lower(),
            r"grant[^;]*rhp_private\.rhp_identity_linkage",
        )

    def test_storage_buckets_are_private_and_separated(self):
        self.assertIn("'rhp-study-files', 'rhp-study-files', false", self.sql)
        self.assertIn("'rhp-consent-evidence', 'rhp-consent-evidence', false", self.sql)
        self.assertIn("create policy rhp_consent_evidence_select_restricted", self.sql)
        self.assertIn("create policy rhp_consent_evidence_insert_fieldwork", self.sql)

    def test_consent_and_protocol_checks_are_on_the_observation_insert_path(self):
        self.assertIn("rhp_private.protocol_allows_observation(", self.sql)
        self.assertIn("rhp_private.current_authorization_matches(", self.sql)
        self.assertIn("order by e.recorded_at desc, e.id desc", self.sql)

    def test_cross_tenant_and_role_tests_are_present(self):
        self.assertIn("fieldworker cannot insert into a different tenant/study", self.tests)
        self.assertIn("analyst is read-only", self.tests)
        self.assertIn("second tenant sees only its own study record", self.tests)
        self.assertIn("application fieldworker cannot read identity linkage", self.tests)
        self.assertIn("select plan(11)", self.tests.lower())

    def test_blueprint_is_not_mislabeled_as_a_migration(self):
        self.assertIn("NOT a deployable migration", self.sql)
        self.assertIn("supabase migration new rhff_secure_study_foundation", self.docs_or_sql_text())

    @staticmethod
    def docs_or_sql_text():
        return (ROOT / "supabase" / "README.md").read_text(encoding="utf-8")


if __name__ == "__main__":
    unittest.main()
