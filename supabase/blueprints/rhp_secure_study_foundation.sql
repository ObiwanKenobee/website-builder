-- RHFF secure study foundation — schema blueprint, NOT a deployable migration.
-- Promote only after running: supabase migration new rhff_secure_study_foundation
-- and moving this reviewed SQL into the CLI-generated migration file.
-- PostgreSQL 15+ / Supabase Auth + Storage. Synthetic test fixtures only.
--
-- This file is intentionally not auto-applied. See supabase/README.md.

begin;

create schema if not exists rhp_private;

revoke all on schema rhp_private from public, anon, authenticated;
grant usage on schema rhp_private to authenticated;

create table public.rhp_tenants (
  id uuid primary key default gen_random_uuid(),
  display_name text not null check (length(btrim(display_name)) between 1 and 120),
  status text not null default 'planning'
    check (status in ('planning', 'active', 'paused', 'closed')),
  created_at timestamptz not null default statement_timestamp()
);

create table public.rhp_studies (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.rhp_tenants(id) on delete restrict,
  study_code text not null check (length(btrim(study_code)) between 1 and 80),
  display_name text not null check (length(btrim(display_name)) between 1 and 160),
  status text not null default 'planning'
    check (status in ('planning', 'active', 'paused', 'closed')),
  created_at timestamptz not null default statement_timestamp(),
  unique (tenant_id, id),
  unique (tenant_id, study_code)
);

create table public.rhp_study_memberships (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null,
  study_id uuid not null,
  user_id uuid not null references auth.users(id) on delete restrict,
  role text not null check (role in (
    'principal_investigator',
    'study_admin',
    'data_steward',
    'fieldworker',
    'analyst',
    'ethics_reviewer',
    'data_protection_reviewer',
    'auditor',
    'community_reviewer'
  )),
  membership_status text not null default 'active'
    check (membership_status in ('active', 'suspended', 'revoked')),
  granted_by uuid references auth.users(id) on delete restrict,
  created_at timestamptz not null default statement_timestamp(),
  updated_at timestamptz not null default statement_timestamp(),
  foreign key (tenant_id, study_id)
    references public.rhp_studies(tenant_id, id) on delete restrict,
  unique (tenant_id, study_id, user_id)
);

create index rhp_memberships_user_scope_idx
  on public.rhp_study_memberships(user_id, tenant_id, study_id, membership_status);

create table public.rhp_protocol_releases (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null,
  study_id uuid not null,
  protocol_id text not null check (length(btrim(protocol_id)) between 1 and 80),
  protocol_version text not null check (length(btrim(protocol_version)) between 1 and 40),
  dictionary_version text not null check (length(btrim(dictionary_version)) between 1 and 40),
  dictionary_sha256 text not null check (dictionary_sha256 ~ '^[0-9a-f]{64}$'),
  release_status text not null default 'draft'
    check (release_status in ('draft', 'pending_approval', 'approved', 'suspended', 'retired')),
  ethics_review_status text not null default 'pending'
    check (ethics_review_status in (
      'pending', 'approved', 'determined_not_human_subjects', 'not_required', 'rejected', 'suspended'
    )),
  site_permission_status text not null default 'pending'
    check (site_permission_status in ('pending', 'approved', 'not_required', 'rejected')),
  research_license_status text not null default 'pending'
    check (research_license_status in ('pending', 'approved', 'not_required', 'rejected')),
  consent_requirement text not null default 'required'
    check (consent_requirement in ('required', 'documented_exception')),
  approved_by uuid references auth.users(id) on delete restrict,
  approved_at timestamptz,
  created_at timestamptz not null default statement_timestamp(),
  foreign key (tenant_id, study_id)
    references public.rhp_studies(tenant_id, id) on delete restrict,
  unique (tenant_id, study_id, id),
  unique (tenant_id, study_id, protocol_id, protocol_version),
  check (
    release_status <> 'approved'
    or (
      approved_by is not null
      and approved_at is not null
      and ethics_review_status in ('approved', 'determined_not_human_subjects', 'not_required')
      and site_permission_status in ('approved', 'not_required')
      and research_license_status in ('approved', 'not_required')
    )
  )
);

create table public.rhp_protocol_indicator_map (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null,
  study_id uuid not null,
  protocol_release_id uuid not null,
  indicator_id text not null check (length(btrim(indicator_id)) between 1 and 80),
  instrument_id text not null check (length(btrim(instrument_id)) between 1 and 80),
  instrument_version text not null check (length(btrim(instrument_version)) between 1 and 40),
  dictionary_version text not null,
  dictionary_sha256 text not null check (dictionary_sha256 ~ '^[0-9a-f]{64}$'),
  measurement_domain_id text not null
    check (measurement_domain_id in ('M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'X', 'Q')),
  component_handling text not null
    check (component_handling in ('single', 'split_components')),
  allowed_component_codes text[] not null
    check (cardinality(allowed_component_codes) > 0),
  allowed_value_types text[] not null
    check (
      cardinality(allowed_value_types) > 0
      and allowed_value_types <@ array['numeric', 'categorical']::text[]
    ),
  allowed_units text[] not null check (cardinality(allowed_units) > 0),
  created_at timestamptz not null default statement_timestamp(),
  foreign key (tenant_id, study_id, protocol_release_id)
    references public.rhp_protocol_releases(tenant_id, study_id, id) on delete restrict,
  unique (tenant_id, study_id, protocol_release_id, indicator_id, instrument_id, instrument_version),
  check (
    (component_handling = 'single' and allowed_component_codes = array['primary']::text[])
    or component_handling = 'split_components'
  )
);

create index rhp_protocol_map_lookup_idx
  on public.rhp_protocol_indicator_map(
    tenant_id, study_id, protocol_release_id, indicator_id, instrument_id, instrument_version
  );

-- Restricted consent evidence is separated from analysis-facing observations.
-- Consent status events are append-only; withdrawal is a new event, not an update.
create table rhp_private.rhp_consent_events (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null,
  study_id uuid not null,
  protocol_release_id uuid not null,
  unit_type text not null check (length(btrim(unit_type)) between 1 and 80),
  unit_code text not null check (length(btrim(unit_code)) between 1 and 120),
  consent_status text not null
    check (consent_status in (
      'confirmed', 'not_applicable_authorized', 'refused', 'withdrawn', 'expired'
    )),
  authorization_status text not null
    check (authorization_status in ('approved', 'not_required_confirmed', 'not_approved')),
  effective_at timestamptz not null,
  expires_at timestamptz,
  recorded_by uuid not null references auth.users(id) on delete restrict,
  evidence_object_ref text,
  recorded_at timestamptz not null default statement_timestamp(),
  foreign key (tenant_id, study_id, protocol_release_id)
    references public.rhp_protocol_releases(tenant_id, study_id, id) on delete restrict,
  check (expires_at is null or expires_at > effective_at),
  check (evidence_object_ref is null or length(evidence_object_ref) <= 240)
);

create index rhp_consent_current_lookup_idx
  on rhp_private.rhp_consent_events(
    tenant_id, study_id, protocol_release_id, unit_type, unit_code, recorded_at desc, id desc
  );

-- The linkage store accepts ciphertext only. Key material is held outside PostgreSQL.
-- No authenticated application role receives table privileges on this table.
create table rhp_private.rhp_identity_linkage (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null,
  study_id uuid not null,
  unit_type text not null,
  unit_code text not null,
  encrypted_payload bytea not null,
  encryption_key_reference text not null check (length(encryption_key_reference) between 1 and 120),
  created_at timestamptz not null default statement_timestamp(),
  foreign key (tenant_id, study_id)
    references public.rhp_studies(tenant_id, id) on delete restrict,
  unique (tenant_id, study_id, unit_type, unit_code)
);

create table public.rhp_observations (
  record_id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null,
  study_id uuid not null,
  protocol_release_id uuid not null,
  protocol_id text not null,
  instrument_id text not null,
  instrument_version text not null,
  indicator_id text not null,
  component_code text not null,
  value_unit text not null,
  site_code text not null,
  unit_type text not null,
  unit_code text not null,
  observation_date date not null,
  reference_period text not null,
  response_status text not null check (response_status in (
    'observed', 'dont_know', 'not_applicable', 'prefer_not', 'refused',
    'not_asked', 'not_measured', 'technical_failure', 'stopped'
  )),
  consent_status text not null
    check (consent_status in ('confirmed', 'not_applicable_authorized')),
  authorization_status text not null
    check (authorization_status in ('approved', 'not_required_confirmed')),
  source_type text not null check (source_type in (
    'self_report', 'observation', 'administrative', 'technical', 'laboratory', 'derived'
  )),
  value_numeric numeric,
  value_category text,
  dictionary_version text not null,
  dictionary_sha256 text not null check (dictionary_sha256 ~ '^[0-9a-f]{64}$'),
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default statement_timestamp(),
  foreign key (tenant_id, study_id, protocol_release_id)
    references public.rhp_protocol_releases(tenant_id, study_id, id) on delete restrict,
  check (length(btrim(protocol_id)) between 1 and 80),
  check (length(btrim(instrument_id)) between 1 and 80),
  check (length(btrim(instrument_version)) between 1 and 40),
  check (length(btrim(indicator_id)) between 1 and 80),
  check (length(btrim(component_code)) between 1 and 80),
  check (length(btrim(value_unit)) between 1 and 80),
  check (length(btrim(site_code)) between 1 and 80),
  check (length(btrim(unit_type)) between 1 and 80),
  check (length(btrim(unit_code)) between 1 and 120),
  check (length(btrim(reference_period)) between 1 and 80),
  check (
    (response_status = 'observed'
      and ((value_numeric is not null) <> (value_category is not null)))
    or
    (response_status <> 'observed'
      and value_numeric is null
      and value_category is null)
  ),
  check (value_category is null or (
    length(value_category) between 1 and 120
    and value_category !~ '^[[:space:]]*[=+@-]'
  )),
  check (dictionary_version = btrim(dictionary_version))
);

-- One record per unit/indicator/component/date/reference-period key.
-- Corrections require a future, separately approved correction workflow; no row is updated in place.
create unique index rhp_observation_natural_key_idx
  on public.rhp_observations(
    tenant_id, study_id, unit_type, unit_code, indicator_id,
    component_code, observation_date, reference_period
  );

create index rhp_observations_study_domain_lookup_idx
  on public.rhp_observations(tenant_id, study_id, protocol_release_id, observation_date);

create table public.rhp_audit_events (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid,
  study_id uuid,
  actor_id uuid references auth.users(id) on delete restrict,
  action text not null check (action in ('insert', 'update', 'delete')),
  resource_table text not null,
  object_reference text not null,
  transaction_id bigint not null default txid_current(),
  occurred_at timestamptz not null default statement_timestamp()
);

create index rhp_audit_scope_idx
  on public.rhp_audit_events(tenant_id, study_id, occurred_at desc);

-- SECURITY DEFINER is limited to fixed, non-exposed helper functions and audit triggers.
-- Every helper binds the lookup to auth.uid(); no caller-supplied user ID is trusted.
create or replace function rhp_private.current_user_has_study_role(
  p_tenant_id uuid,
  p_study_id uuid,
  p_roles text[]
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select (select auth.uid()) is not null
    and exists (
      select 1
      from public.rhp_study_memberships m
      where m.tenant_id = p_tenant_id
        and m.study_id = p_study_id
        and m.user_id = (select auth.uid())
        and m.membership_status = 'active'
        and m.role = any(p_roles)
    );
$function$;

create or replace function rhp_private.current_user_has_tenant_membership(
  p_tenant_id uuid
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select (select auth.uid()) is not null
    and exists (
      select 1
      from public.rhp_study_memberships m
      where m.tenant_id = p_tenant_id
        and m.user_id = (select auth.uid())
        and m.membership_status = 'active'
    );
$function$;

-- Storage folder layout is exactly: tenant UUID / study UUID / opaque filename.
-- Text comparison avoids casting an attacker-controlled path segment to UUID.
create or replace function rhp_private.current_user_has_study_role_path(
  p_tenant_path text,
  p_study_path text,
  p_roles text[]
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select (select auth.uid()) is not null
    and exists (
      select 1
      from public.rhp_study_memberships m
      where m.tenant_id::text = p_tenant_path
        and m.study_id::text = p_study_path
        and m.user_id = (select auth.uid())
        and m.membership_status = 'active'
        and m.role = any(p_roles)
    );
$function$;

create or replace function rhp_private.protocol_release_is_collecting(
  p_tenant_id uuid,
  p_study_id uuid,
  p_protocol_release_id uuid
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select exists (
    select 1
    from public.rhp_protocol_releases p
    join public.rhp_studies s
      on s.tenant_id = p.tenant_id and s.id = p.study_id
    where p.tenant_id = p_tenant_id
      and p.study_id = p_study_id
      and p.id = p_protocol_release_id
      and rhp_private.current_user_has_study_role(
        p_tenant_id, p_study_id,
        array['principal_investigator', 'study_admin', 'data_steward', 'fieldworker']::text[]
      )
      and p.release_status = 'approved'
      and p.ethics_review_status in ('approved', 'determined_not_human_subjects', 'not_required')
      and p.site_permission_status in ('approved', 'not_required')
      and p.research_license_status in ('approved', 'not_required')
      and s.status = 'active'
  );
$function$;

create or replace function rhp_private.protocol_allows_observation(
  p_tenant_id uuid,
  p_study_id uuid,
  p_protocol_release_id uuid,
  p_protocol_id text,
  p_instrument_id text,
  p_instrument_version text,
  p_indicator_id text,
  p_component_code text,
  p_value_type text,
  p_value_unit text,
  p_dictionary_version text,
  p_dictionary_sha256 text
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select exists (
    select 1
    from public.rhp_protocol_releases p
    join public.rhp_protocol_indicator_map m
      on m.tenant_id = p.tenant_id
     and m.study_id = p.study_id
     and m.protocol_release_id = p.id
    join public.rhp_studies s
      on s.tenant_id = p.tenant_id and s.id = p.study_id
    where p.tenant_id = p_tenant_id
      and p.study_id = p_study_id
      and p.id = p_protocol_release_id
      and p.protocol_id = p_protocol_id
      and rhp_private.current_user_has_study_role(
        p_tenant_id, p_study_id,
        array['principal_investigator', 'study_admin', 'data_steward', 'fieldworker']::text[]
      )
      and p.release_status = 'approved'
      and p.ethics_review_status in ('approved', 'determined_not_human_subjects', 'not_required')
      and p.site_permission_status in ('approved', 'not_required')
      and p.research_license_status in ('approved', 'not_required')
      and s.status = 'active'
      and p.dictionary_version = p_dictionary_version
      and p.dictionary_sha256 = p_dictionary_sha256
      and m.dictionary_version = p_dictionary_version
      and m.dictionary_sha256 = p_dictionary_sha256
      and m.indicator_id = p_indicator_id
      and m.instrument_id = p_instrument_id
      and m.instrument_version = p_instrument_version
      and p_component_code = any(m.allowed_component_codes)
      and p_value_type = any(m.allowed_value_types)
      and p_value_unit = any(m.allowed_units)
  );
$function$;

create or replace function rhp_private.current_authorization_matches(
  p_tenant_id uuid,
  p_study_id uuid,
  p_protocol_release_id uuid,
  p_unit_type text,
  p_unit_code text,
  p_consent_status text,
  p_authorization_status text
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select exists (
    select 1
    from public.rhp_protocol_releases p
    join lateral (
      select e.consent_status, e.authorization_status, e.effective_at, e.expires_at
      from rhp_private.rhp_consent_events e
      where e.tenant_id = p_tenant_id
        and e.study_id = p_study_id
        and e.protocol_release_id = p_protocol_release_id
        and e.unit_type = p_unit_type
        and e.unit_code = p_unit_code
      order by e.recorded_at desc, e.id desc
      limit 1
    ) latest on true
    where p.tenant_id = p_tenant_id
      and p.study_id = p_study_id
      and p.id = p_protocol_release_id
      and rhp_private.current_user_has_study_role(
        p_tenant_id, p_study_id,
        array['principal_investigator', 'study_admin', 'data_steward', 'fieldworker']::text[]
      )
      and p.release_status = 'approved'
      and latest.effective_at <= statement_timestamp()
      and (latest.expires_at is null or latest.expires_at > statement_timestamp())
      and latest.consent_status = p_consent_status
      and latest.authorization_status = p_authorization_status
      and (
        (p.consent_requirement = 'required'
          and latest.consent_status = 'confirmed'
          and latest.authorization_status = 'approved')
        or
        (p.consent_requirement = 'documented_exception'
          and latest.consent_status = 'not_applicable_authorized'
          and latest.authorization_status = 'not_required_confirmed')
      )
  );
$function$;

create or replace function rhp_private.capture_research_audit_event()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_row jsonb;
begin
  if tg_op = 'DELETE' then
    v_row := to_jsonb(old);
  else
    v_row := to_jsonb(new);
  end if;

  insert into public.rhp_audit_events (
    tenant_id, study_id, actor_id, action, resource_table, object_reference
  )
  values (
    nullif(v_row ->> 'tenant_id', '')::uuid,
    nullif(v_row ->> 'study_id', '')::uuid,
    (select auth.uid()),
    lower(tg_op),
    tg_table_name,
    coalesce(v_row ->> 'record_id', v_row ->> 'id', v_row ->> 'user_id', 'unknown')
  );

  if tg_op = 'DELETE' then
    return old;
  end if;
  return new;
end;
$function$;

revoke all on function rhp_private.current_user_has_study_role(uuid, uuid, text[]) from public, anon;
revoke all on function rhp_private.current_user_has_tenant_membership(uuid) from public, anon;
revoke all on function rhp_private.current_user_has_study_role_path(text, text, text[]) from public, anon;
revoke all on function rhp_private.protocol_release_is_collecting(uuid, uuid, uuid) from public, anon;
revoke all on function rhp_private.protocol_allows_observation(uuid, uuid, uuid, text, text, text, text, text, text, text, text, text) from public, anon;
revoke all on function rhp_private.current_authorization_matches(uuid, uuid, uuid, text, text, text, text) from public, anon;
revoke all on function rhp_private.capture_research_audit_event() from public, anon, authenticated;

grant execute on function rhp_private.current_user_has_study_role(uuid, uuid, text[]) to authenticated;
grant execute on function rhp_private.current_user_has_tenant_membership(uuid) to authenticated;
grant execute on function rhp_private.current_user_has_study_role_path(text, text, text[]) to authenticated;
grant execute on function rhp_private.protocol_release_is_collecting(uuid, uuid, uuid) to authenticated;
grant execute on function rhp_private.protocol_allows_observation(uuid, uuid, uuid, text, text, text, text, text, text, text, text, text) to authenticated;
grant execute on function rhp_private.current_authorization_matches(uuid, uuid, uuid, text, text, text, text) to authenticated;

alter table public.rhp_tenants enable row level security;
alter table public.rhp_studies enable row level security;
alter table public.rhp_study_memberships enable row level security;
alter table public.rhp_protocol_releases enable row level security;
alter table public.rhp_protocol_indicator_map enable row level security;
alter table public.rhp_observations enable row level security;
alter table public.rhp_audit_events enable row level security;
alter table rhp_private.rhp_consent_events enable row level security;
alter table rhp_private.rhp_identity_linkage enable row level security;

create policy rhp_tenants_select_member
  on public.rhp_tenants for select to authenticated
  using (rhp_private.current_user_has_tenant_membership(id));

create policy rhp_studies_select_member
  on public.rhp_studies for select to authenticated
  using (rhp_private.current_user_has_study_role(
    tenant_id, id,
    array[
      'principal_investigator', 'study_admin', 'data_steward', 'fieldworker',
      'analyst', 'ethics_reviewer', 'data_protection_reviewer', 'auditor', 'community_reviewer'
    ]::text[]
  ));

create policy rhp_memberships_select_self_or_admin
  on public.rhp_study_memberships for select to authenticated
  using (
    user_id = (select auth.uid())
    or rhp_private.current_user_has_study_role(
      tenant_id, study_id, array['principal_investigator', 'study_admin']::text[]
    )
  );

create policy rhp_memberships_insert_admin
  on public.rhp_study_memberships for insert to authenticated
  with check (
    membership_status = 'active'
    and role <> 'principal_investigator'
    and user_id <> (select auth.uid())
    and rhp_private.current_user_has_study_role(
      tenant_id, study_id, array['principal_investigator', 'study_admin']::text[]
    )
  );

create policy rhp_memberships_update_admin
  on public.rhp_study_memberships for update to authenticated
  using (
    user_id <> (select auth.uid())
    and rhp_private.current_user_has_study_role(
      tenant_id, study_id, array['principal_investigator', 'study_admin']::text[]
    )
  )
  with check (
    user_id <> (select auth.uid())
    and role <> 'principal_investigator'
    and rhp_private.current_user_has_study_role(
      tenant_id, study_id, array['principal_investigator', 'study_admin']::text[]
    )
  );

create policy rhp_protocol_releases_select_member
  on public.rhp_protocol_releases for select to authenticated
  using (rhp_private.current_user_has_study_role(
    tenant_id, study_id,
    array[
      'principal_investigator', 'study_admin', 'data_steward', 'fieldworker',
      'analyst', 'ethics_reviewer', 'data_protection_reviewer', 'auditor'
    ]::text[]
  ));

create policy rhp_protocol_indicator_map_select_member
  on public.rhp_protocol_indicator_map for select to authenticated
  using (rhp_private.current_user_has_study_role(
    tenant_id, study_id,
    array[
      'principal_investigator', 'study_admin', 'data_steward', 'fieldworker',
      'analyst', 'ethics_reviewer', 'auditor'
    ]::text[]
  ));

create policy rhp_observations_select_authorized
  on public.rhp_observations for select to authenticated
  using (
    rhp_private.current_user_has_study_role(
      tenant_id, study_id,
      array['principal_investigator', 'study_admin', 'data_steward', 'analyst', 'auditor']::text[]
    )
    or (
      created_by = (select auth.uid())
      and rhp_private.current_user_has_study_role(
        tenant_id, study_id, array['fieldworker']::text[]
      )
    )
  );

create policy rhp_observations_insert_authorized
  on public.rhp_observations for insert to authenticated
  with check (
    created_by = (select auth.uid())
    and rhp_private.current_user_has_study_role(
      tenant_id, study_id,
      array['principal_investigator', 'study_admin', 'data_steward', 'fieldworker']::text[]
    )
    and rhp_private.protocol_allows_observation(
      tenant_id, study_id, protocol_release_id, protocol_id, instrument_id,
      instrument_version, indicator_id, component_code,
      case
        when value_numeric is not null then 'numeric'
        when value_category is not null then 'categorical'
        else 'missing'
      end,
      value_unit, dictionary_version, dictionary_sha256
    )
    and rhp_private.current_authorization_matches(
      tenant_id, study_id, protocol_release_id, unit_type, unit_code,
      consent_status, authorization_status
    )
  );

create policy rhp_consent_events_insert_authorized
  on rhp_private.rhp_consent_events for insert to authenticated
  with check (
    recorded_by = (select auth.uid())
    and rhp_private.current_user_has_study_role(
      tenant_id, study_id,
      array['principal_investigator', 'study_admin', 'fieldworker']::text[]
    )
    and rhp_private.protocol_release_is_collecting(
      tenant_id, study_id, protocol_release_id
    )
  );

create policy rhp_consent_events_select_restricted
  on rhp_private.rhp_consent_events for select to authenticated
  using (
    rhp_private.current_user_has_study_role(
      tenant_id, study_id,
      array[
        'principal_investigator', 'study_admin',
        'ethics_reviewer', 'data_protection_reviewer'
      ]::text[]
    )
  );

create policy rhp_audit_events_select_auditor
  on public.rhp_audit_events for select to authenticated
  using (
    study_id is not null
    and rhp_private.current_user_has_study_role(
      tenant_id, study_id,
      array['principal_investigator', 'study_admin', 'auditor']::text[]
    )
  );

revoke all on public.rhp_tenants, public.rhp_studies, public.rhp_study_memberships,
  public.rhp_protocol_releases, public.rhp_protocol_indicator_map,
  public.rhp_observations, public.rhp_audit_events
  from public, anon, authenticated;

grant usage on schema public to authenticated;
grant select on public.rhp_tenants, public.rhp_studies,
  public.rhp_study_memberships, public.rhp_protocol_releases,
  public.rhp_protocol_indicator_map, public.rhp_observations,
  public.rhp_audit_events to authenticated;
grant insert on public.rhp_study_memberships to authenticated;
grant update (role, membership_status) on public.rhp_study_memberships to authenticated;
grant insert on public.rhp_observations to authenticated;

revoke all on rhp_private.rhp_consent_events, rhp_private.rhp_identity_linkage
  from public, anon, authenticated;
grant insert, select on rhp_private.rhp_consent_events to authenticated;

create trigger rhp_membership_audit
  after insert or update on public.rhp_study_memberships
  for each row execute function rhp_private.capture_research_audit_event();

create trigger rhp_observation_audit
  after insert on public.rhp_observations
  for each row execute function rhp_private.capture_research_audit_event();

create trigger rhp_consent_audit
  after insert on rhp_private.rhp_consent_events
  for each row execute function rhp_private.capture_research_audit_event();

-- Both buckets are private. Signed URLs must be provider-generated and short-lived.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('rhp-study-files', 'rhp-study-files', false, 10485760, array['application/pdf', 'text/csv']),
  ('rhp-consent-evidence', 'rhp-consent-evidence', false, 10485760, array['application/pdf'])
on conflict (id) do nothing;

create policy rhp_study_files_select
  on storage.objects for select to authenticated
  using (
    bucket_id = 'rhp-study-files'
    and cardinality(storage.foldername(name)) = 2
    and rhp_private.current_user_has_study_role_path(
      (storage.foldername(name))[1],
      (storage.foldername(name))[2],
      array[
        'principal_investigator', 'study_admin', 'data_steward', 'analyst', 'auditor'
      ]::text[]
    )
  );

create policy rhp_study_files_insert
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'rhp-study-files'
    and cardinality(storage.foldername(name)) = 2
    and rhp_private.current_user_has_study_role_path(
      (storage.foldername(name))[1],
      (storage.foldername(name))[2],
      array['principal_investigator', 'study_admin', 'data_steward', 'fieldworker']::text[]
    )
    and name ~ '^[0-9a-f-]{36}/[0-9a-f-]{36}/[0-9a-f-]{36}\.(pdf|csv)$'
  );

create policy rhp_consent_evidence_select_restricted
  on storage.objects for select to authenticated
  using (
    bucket_id = 'rhp-consent-evidence'
    and cardinality(storage.foldername(name)) = 2
    and rhp_private.current_user_has_study_role_path(
      (storage.foldername(name))[1],
      (storage.foldername(name))[2],
      array[
        'principal_investigator', 'study_admin',
        'ethics_reviewer', 'data_protection_reviewer'
      ]::text[]
    )
  );

create policy rhp_consent_evidence_insert_fieldwork
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'rhp-consent-evidence'
    and cardinality(storage.foldername(name)) = 2
    and rhp_private.current_user_has_study_role_path(
      (storage.foldername(name))[1],
      (storage.foldername(name))[2],
      array['principal_investigator', 'study_admin', 'fieldworker']::text[]
    )
    and name ~ '^[0-9a-f-]{36}/[0-9a-f-]{36}/[0-9a-f-]{36}\.pdf$'
  );

commit;
