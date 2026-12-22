# Supabase Research Data Layer

**Status:** Design and test artifacts only · 22 December 2026  
**Current environment:** No RHP Supabase project has been provisioned or approved.

> Do not apply these files to an existing Atlas Sanctum project or any inactive project. Do not enter participant data. The current /collection page remains synthetic-only.

## Files

| Path | Purpose |
|---|---|
| [Blueprint SQL](blueprints/rhp_secure_study_foundation.sql) | Candidate PostgreSQL schema, role-scoped RLS, consent validation, append-only observation/audit patterns and private Storage policies |
| [pgTAP isolation test](tests/rhp_rls_isolation.test.sql) | Synthetic cross-tenant, fieldworker, analyst, consent and identity-linkage access tests |

The SQL under blueprints/ is not a migration and is not automatically applied by Supabase. It must be reviewed and promoted through the CLI-generated migration workflow.

## Local setup

Use a disposable local environment only. The Supabase CLI release line changed materially in v3: local database commands target the local stack by default, while hosted changes require an explicit remote target and confirmation. Pin a reviewed CLI version for team/CI consistency.

1. Clone the repository and install the Supabase CLI using the official [CLI installation instructions](https://supabase.com/docs/guides/cli).
2. Run supabase init at the repository root if local Supabase configuration does not yet exist. Review the generated supabase/config.toml; keep only public exposed through the Data API. Do not expose rhp_private.
3. Generate the migration filename with the CLI; do not invent its timestamp:

   ~~~bash
   supabase migration new rhff_secure_study_foundation
   ~~~

4. Copy the contents of blueprints/rhp_secure_study_foundation.sql into the migration file that the CLI created under supabase/migrations/.
5. Review the SQL with a PostgreSQL/Supabase specialist. In particular, review helper-function ownership and grants, storage folder naming, consent-evidence workflows, approval-state administration, append-only correction handling, and the exact data dictionary release mapping.
6. Start a local stack and run the pgTAP suite:

   ~~~bash
   supabase start
   supabase test db
   supabase stop --no-backup
   ~~~

7. Do not add a hosted project reference or deploy with supabase db push --remote until the controller, organization, region, processor terms, approvals, access matrix, retention, backup and incident controls are formally approved.

## Security model in the blueprint

- Study membership, not authentication alone, authorizes data access.
- The RLS helper functions use a fixed search path, are kept in a non-exposed schema, and bind authorization to auth.uid(). They use SECURITY DEFINER only to avoid recursive RLS lookups for membership and consent checks. Their code, ownership and EXECUTE privileges require specialist review before use.
- Fieldworkers can submit records for their assigned studies and read their own submitted records. Analysts can read approved de-identified observations but cannot submit records. Community reviewers do not receive participant-level observation access.
- Protocol approval, indicator/instrument alignment, domain, component, value type, units, dictionary hash and a current consent/authorization event are checked server-side.
- Consent events are append-only. Withdrawal is represented as a new event and prevents subsequent observation inserts.
- Identity linkage stores ciphertext only and receives no grants for normal application roles. Key material must remain outside PostgreSQL.
- Study files and consent evidence use separate private Storage buckets. Paths follow tenant UUID / study UUID / opaque UUID filename; user-identifying names are prohibited.
- Storage access events require additional provider/application log monitoring; the database trigger does not create an audit event for every object download.

## Known limitations / mandatory review items

This blueprint is a first authorization slice, not production-ready infrastructure.

- It does not define an administrative workflow to create tenants, approve protocols, map each official RHFF dictionary row, assign the initial principal investigator or review membership grants.
- The evidence_object_ref is an opaque reference only. The future consent workflow must ensure the referenced evidence belongs to the same tenant and study and is stored in the restricted bucket.
- The SQL assumes the deployment's Auth and Storage schemas and roles are present. It has not been executed against a local or hosted database in this environment.
- The pgTAP suite has been authored but not executed. It must pass on the pinned local Supabase stack and be independently reviewed before the migration is accepted.
- The current GitHub Actions runner issue has also prevented repository CI from producing executed test steps. A green Vercel deployment does not establish database or policy correctness.
- No migration timestamp, database project, region, credentials, secrets, production data flow or external billing resource has been created by this work.

## Authoritative references

- [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Securing the Data API](https://supabase.com/docs/guides/api/securing-your-api)
- [Storage access control](https://supabase.com/docs/guides/storage/security/access-control)
- [Database migrations](https://supabase.com/docs/guides/local-development/database-migrations)
- [RHP secure research architecture](../docs/secure-research-infrastructure.md)
- [RHP research data threat model](../docs/research-data-threat-model.md)
- [Secure research readiness checklist](../tools/data-protocols/secure-research-readiness-checklist.md)
