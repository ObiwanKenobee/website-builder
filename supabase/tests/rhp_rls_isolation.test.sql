-- RHFF RLS isolation tests. Run with: supabase test db
-- Requires the reviewed schema migration produced from ../blueprints/rhp_secure_study_foundation.sql.
-- Every record and identity below is synthetic and rolled back.

begin;

create extension if not exists pgtap with schema extensions;
select plan(12);

insert into auth.users (
  id, instance_id, aud, role, email, encrypted_password,
  email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at
)
values
  ('10000000-0000-4000-8000-000000000001', null, 'authenticated', 'authenticated', 'pi-a@example.invalid', '', statement_timestamp(), '{}'::jsonb, '{}'::jsonb, statement_timestamp(), statement_timestamp()),
  ('10000000-0000-4000-8000-000000000002', null, 'authenticated', 'authenticated', 'field-a@example.invalid', '', statement_timestamp(), '{}'::jsonb, '{}'::jsonb, statement_timestamp(), statement_timestamp()),
  ('10000000-0000-4000-8000-000000000003', null, 'authenticated', 'authenticated', 'analyst-a@example.invalid', '', statement_timestamp(), '{}'::jsonb, '{}'::jsonb, statement_timestamp(), statement_timestamp()),
  ('20000000-0000-4000-8000-000000000001', null, 'authenticated', 'authenticated', 'pi-b@example.invalid', '', statement_timestamp(), '{}'::jsonb, '{}'::jsonb, statement_timestamp(), statement_timestamp()),
  ('20000000-0000-4000-8000-000000000002', null, 'authenticated', 'authenticated', 'field-b@example.invalid', '', statement_timestamp(), '{}'::jsonb, '{}'::jsonb, statement_timestamp(), statement_timestamp())
on conflict (id) do nothing;

insert into public.rhp_tenants (id, display_name, status) values
  ('aaaaaaaa-0000-4000-8000-000000000001', 'Synthetic Tenant A', 'active'),
  ('bbbbbbbb-0000-4000-8000-000000000001', 'Synthetic Tenant B', 'active');

insert into public.rhp_studies (id, tenant_id, study_code, display_name, status) values
  ('aaaaaaaa-1000-4000-8000-000000000001', 'aaaaaaaa-0000-4000-8000-000000000001', 'TEST-A', 'Synthetic Study A', 'active'),
  ('bbbbbbbb-1000-4000-8000-000000000001', 'bbbbbbbb-0000-4000-8000-000000000001', 'TEST-B', 'Synthetic Study B', 'active');

insert into public.rhp_study_memberships (
  tenant_id, study_id, user_id, role, membership_status, granted_by
) values
  ('aaaaaaaa-0000-4000-8000-000000000001', 'aaaaaaaa-1000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000001', 'principal_investigator', 'active', '10000000-0000-4000-8000-000000000001'),
  ('aaaaaaaa-0000-4000-8000-000000000001', 'aaaaaaaa-1000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000002', 'fieldworker', 'active', '10000000-0000-4000-8000-000000000001'),
  ('aaaaaaaa-0000-4000-8000-000000000001', 'aaaaaaaa-1000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000003', 'analyst', 'active', '10000000-0000-4000-8000-000000000001'),
  ('bbbbbbbb-0000-4000-8000-000000000001', 'bbbbbbbb-1000-4000-8000-000000000001', '20000000-0000-4000-8000-000000000001', 'principal_investigator', 'active', '20000000-0000-4000-8000-000000000001'),
  ('bbbbbbbb-0000-4000-8000-000000000001', 'bbbbbbbb-1000-4000-8000-000000000001', '20000000-0000-4000-8000-000000000002', 'fieldworker', 'active', '20000000-0000-4000-8000-000000000001');

insert into public.rhp_protocol_releases (
  id, tenant_id, study_id, protocol_id, protocol_version,
  dictionary_version, dictionary_sha256, release_status,
  ethics_review_status, site_permission_status, research_license_status,
  consent_requirement, approved_by, approved_at
) values
  ('aaaaaaaa-2000-4000-8000-000000000001', 'aaaaaaaa-0000-4000-8000-000000000001', 'aaaaaaaa-1000-4000-8000-000000000001', 'RHP-TEST-A', '0.1', 'synthetic-test', repeat('a', 64), 'approved', 'approved', 'approved', 'not_required', 'required', '10000000-0000-4000-8000-000000000001', statement_timestamp()),
  ('bbbbbbbb-2000-4000-8000-000000000001', 'bbbbbbbb-0000-4000-8000-000000000001', 'bbbbbbbb-1000-4000-8000-000000000001', 'RHP-TEST-B', '0.1', 'synthetic-test', repeat('b', 64), 'approved', 'approved', 'approved', 'not_required', 'required', '20000000-0000-4000-8000-000000000001', statement_timestamp());

insert into public.rhp_protocol_indicator_map (
  tenant_id, study_id, protocol_release_id, indicator_id, instrument_id,
  instrument_version, dictionary_version, dictionary_sha256,
  measurement_domain_id, component_handling,
  allowed_component_codes, allowed_value_types, allowed_units
) values
  ('aaaaaaaa-0000-4000-8000-000000000001', 'aaaaaaaa-1000-4000-8000-000000000001', 'aaaaaaaa-2000-4000-8000-000000000001', 'TEST-M1-001', 'TEST-INS-001', '0.1', 'synthetic-test', repeat('a', 64), 'M1', 'single', array['primary'], array['numeric'], array['minutes']),
  ('bbbbbbbb-0000-4000-8000-000000000001', 'bbbbbbbb-1000-4000-8000-000000000001', 'bbbbbbbb-2000-4000-8000-000000000001', 'TEST-M1-001', 'TEST-INS-001', '0.1', 'synthetic-test', repeat('b', 64), 'M1', 'single', array['primary'], array['numeric'], array['minutes']);

insert into rhp_private.rhp_consent_events (
  tenant_id, study_id, protocol_release_id, unit_type, unit_code,
  consent_status, authorization_status, effective_at, recorded_by
) values
  ('aaaaaaaa-0000-4000-8000-000000000001', 'aaaaaaaa-1000-4000-8000-000000000001', 'aaaaaaaa-2000-4000-8000-000000000001', 'household', 'SYN-A-001', 'confirmed', 'approved', statement_timestamp() - interval '1 hour', '10000000-0000-4000-8000-000000000002'),
  ('aaaaaaaa-0000-4000-8000-000000000001', 'aaaaaaaa-1000-4000-8000-000000000001', 'aaaaaaaa-2000-4000-8000-000000000001', 'household', 'SYN-A-002', 'confirmed', 'approved', statement_timestamp() - interval '1 hour', '10000000-0000-4000-8000-000000000002'),
  ('bbbbbbbb-0000-4000-8000-000000000001', 'bbbbbbbb-1000-4000-8000-000000000001', 'bbbbbbbb-2000-4000-8000-000000000001', 'household', 'SYN-B-001', 'confirmed', 'approved', statement_timestamp() - interval '1 hour', '20000000-0000-4000-8000-000000000002');

insert into public.rhp_observations (
  record_id, tenant_id, study_id, protocol_release_id, protocol_id, instrument_id,
  instrument_version, indicator_id, component_code, value_unit, site_code,
  unit_type, unit_code, observation_date, reference_period, response_status,
  consent_status, authorization_status, source_type, value_numeric,
  dictionary_version, dictionary_sha256, created_by
) values
  ('aaaaaaaa-3000-4000-8000-000000000001', 'aaaaaaaa-0000-4000-8000-000000000001', 'aaaaaaaa-1000-4000-8000-000000000001', 'aaaaaaaa-2000-4000-8000-000000000001', 'RHP-TEST-A', 'TEST-INS-001', '0.1', 'TEST-M1-001', 'primary', 'minutes', 'SITE-A', 'household', 'SYN-A-001', current_date, 'current-day', 'observed', 'confirmed', 'approved', 'self_report', 15, 'synthetic-test', repeat('a', 64), '10000000-0000-4000-8000-000000000002'),
  ('aaaaaaaa-3000-4000-8000-000000000002', 'aaaaaaaa-0000-4000-8000-000000000001', 'aaaaaaaa-1000-4000-8000-000000000001', 'aaaaaaaa-2000-4000-8000-000000000001', 'RHP-TEST-A', 'TEST-INS-001', '0.1', 'TEST-M1-001', 'primary', 'minutes', 'SITE-A', 'household', 'SYN-A-002', current_date, 'current-day', 'observed', 'confirmed', 'approved', 'self_report', 25, 'synthetic-test', repeat('a', 64), '10000000-0000-4000-8000-000000000001'),
  ('bbbbbbbb-3000-4000-8000-000000000001', 'bbbbbbbb-0000-4000-8000-000000000001', 'bbbbbbbb-1000-4000-8000-000000000001', 'bbbbbbbb-2000-4000-8000-000000000001', 'RHP-TEST-B', 'TEST-INS-001', '0.1', 'TEST-M1-001', 'primary', 'minutes', 'SITE-B', 'household', 'SYN-B-001', current_date, 'current-day', 'observed', 'confirmed', 'approved', 'self_report', 35, 'synthetic-test', repeat('b', 64), '20000000-0000-4000-8000-000000000002');

-- Fieldworker A: can see only the one record created by that fieldworker.
set local role authenticated;
select set_config('request.jwt.claim.sub', '10000000-0000-4000-8000-000000000002', true);
select set_config('request.jwt.claims', '{"sub":"10000000-0000-4000-8000-000000000002","role":"authenticated"}', true);

select results_eq(
  'select count(*)::bigint from public.rhp_observations',
  array[1::bigint],
  'fieldworker sees only own records in assigned study'
);

select results_eq(
  'select count(*)::bigint from public.rhp_studies',
  array[1::bigint],
  'fieldworker cannot discover another study'
);

select results_eq(
  'select count(*)::bigint from rhp_private.rhp_consent_events',
  array[0::bigint],
  'fieldworker cannot read consent evidence after recording it'
);

select throws_ok(
  $$insert into public.rhp_observations (
    tenant_id, study_id, protocol_release_id, protocol_id, instrument_id,
    instrument_version, indicator_id, component_code, value_unit, site_code,
    unit_type, unit_code, observation_date, reference_period, response_status,
    consent_status, authorization_status, source_type, value_numeric,
    dictionary_version, dictionary_sha256, created_by
  ) values (
    'bbbbbbbb-0000-4000-8000-000000000001',
    'bbbbbbbb-1000-4000-8000-000000000001',
    'bbbbbbbb-2000-4000-8000-000000000001',
    'RHP-TEST-B', 'TEST-INS-001', '0.1', 'TEST-M1-001', 'primary',
    'minutes', 'SITE-B', 'household', 'SYN-B-999', current_date, 'current-day',
    'observed', 'confirmed', 'approved', 'self_report', 99,
    'synthetic-test', repeat('b', 64),
    '10000000-0000-4000-8000-000000000002'
  )$$,
  '42501',
  null,
  'fieldworker cannot insert into a different tenant/study'
);

select throws_ok(
  $$update public.rhp_observations set value_numeric = 999 where record_id = 'aaaaaaaa-3000-4000-8000-000000000001'$$,
  '42501',
  null,
  'observations cannot be edited in place'
);

select throws_ok(
  $query$select * from rhp_private.rhp_identity_linkage$query$,
  '42501',
  null,
  'application fieldworker cannot read identity linkage'
);

select results_eq(
  $query$with attempted as (
      update public.rhp_study_memberships
      set role = 'principal_investigator'
      where tenant_id = 'aaaaaaaa-0000-4000-8000-000000000001'
        and study_id = 'aaaaaaaa-1000-4000-8000-000000000001'
        and user_id = auth.uid()
      returning 1
    )
    select count(*)::bigint from attempted$query$,
  array[0::bigint],
  'fieldworker cannot elevate own study role'
);

reset role;

-- Analyst A can read de-identified study rows but cannot submit observations.
select set_config('request.jwt.claim.sub', '10000000-0000-4000-8000-000000000003', true);
select set_config('request.jwt.claims', '{"sub":"10000000-0000-4000-8000-000000000003","role":"authenticated"}', true);
set local role authenticated;

select results_eq(
  'select count(*)::bigint from public.rhp_observations',
  array[2::bigint],
  'analyst can read approved de-identified records in assigned study'
);

select throws_ok(
  $$insert into public.rhp_observations (
    tenant_id, study_id, protocol_release_id, protocol_id, instrument_id,
    instrument_version, indicator_id, component_code, value_unit, site_code,
    unit_type, unit_code, observation_date, reference_period, response_status,
    consent_status, authorization_status, source_type, value_numeric,
    dictionary_version, dictionary_sha256, created_by
  ) values (
    'aaaaaaaa-0000-4000-8000-000000000001',
    'aaaaaaaa-1000-4000-8000-000000000001',
    'aaaaaaaa-2000-4000-8000-000000000001',
    'RHP-TEST-A', 'TEST-INS-001', '0.1', 'TEST-M1-001', 'primary',
    'minutes', 'SITE-A', 'household', 'SYN-A-003', current_date, 'current-day',
    'observed', 'confirmed', 'approved', 'self_report', 99,
    'synthetic-test', repeat('a', 64),
    '10000000-0000-4000-8000-000000000003'
  )$$,
  '42501',
  null,
  'analyst is read-only'
);

reset role;

-- Fieldworker B cannot see or mutate Tenant A.
select set_config('request.jwt.claim.sub', '20000000-0000-4000-8000-000000000002', true);
select set_config('request.jwt.claims', '{"sub":"20000000-0000-4000-8000-000000000002","role":"authenticated"}', true);
set local role authenticated;

select results_eq(
  'select count(*)::bigint from public.rhp_observations',
  array[1::bigint],
  'second tenant sees only its own study record'
);

select results_eq(
  'select count(*)::bigint from public.rhp_tenants',
  array[1::bigint],
  'tenant listing is scoped to active study membership'
);

select results_eq(
  'select count(*)::bigint from public.rhp_audit_events',
  array[0::bigint],
  'fieldworker cannot read audit events'
);

reset role;
select * from finish();
rollback;
