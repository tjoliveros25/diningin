-- DiningIn cloud, stage 1: sign-in and shared plans.
-- Copyright (c) 2026 Tristan James Oliveros. All rights reserved. See LICENSE.
--
-- Run this once in your Supabase project: Dashboard -> SQL Editor -> New query,
-- paste the whole file, then Run. It is safe to run again.

-- 1. Plans: one row per event plan. The planner's whole plan is kept in `data`.
create table if not exists public.plans (
  id          uuid primary key default gen_random_uuid(),
  owner       uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name        text not null default 'Untitled project',
  data        jsonb not null,
  version     integer not null default 1,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  updated_by  uuid default auth.uid()
);

-- 2. Members: who may open each plan, and with which DiningIn role.
create table if not exists public.plan_members (
  plan_id   uuid not null references public.plans (id) on delete cascade,
  user_id   uuid not null references auth.users (id) on delete cascade,
  role      text not null check (role in ('planner', 'door', 'viewer')),
  added_at  timestamptz not null default now(),
  primary key (plan_id, user_id)
);
create index if not exists plan_members_user on public.plan_members (user_id);

-- 3. Your role on a plan (null if you are not a member). Used by the rules below.
create or replace function public.plan_role(p uuid)
returns text
language sql stable security definer
set search_path = public
as $$
  select role from public.plan_members where plan_id = p and user_id = auth.uid()
$$;

-- 4. Whoever creates a plan becomes its planner.
create or replace function public.add_owner_member()
returns trigger
language plpgsql security definer
set search_path = public
as $$
begin
  insert into public.plan_members (plan_id, user_id, role)
  values (new.id, new.owner, 'planner')
  on conflict do nothing;
  return new;
end
$$;
drop trigger if exists plans_owner_member on public.plans;
create trigger plans_owner_member
  after insert on public.plans
  for each row execute function public.add_owner_member();

-- 5. Every save bumps the version, so two people can't silently overwrite each other.
--    The owner and id can never be changed by an update.
create or replace function public.bump_plan_version()
returns trigger
language plpgsql
as $$
begin
  new.id         := old.id;
  new.owner      := old.owner;
  new.created_at := old.created_at;
  new.version    := old.version + 1;
  new.updated_at := now();
  new.updated_by := auth.uid();
  return new;
end
$$;
drop trigger if exists plans_bump_version on public.plans;
create trigger plans_bump_version
  before update on public.plans
  for each row execute function public.bump_plan_version();

-- 6. Row-level security: nobody sees or changes a plan they don't belong to.
alter table public.plans        enable row level security;
alter table public.plan_members enable row level security;

drop policy if exists "Members can read their plans"            on public.plans;
drop policy if exists "Signed-in people can create plans"       on public.plans;
drop policy if exists "Planners and door staff can save plans"  on public.plans;
drop policy if exists "Owners can delete their plans"           on public.plans;
drop policy if exists "People can see memberships they share"   on public.plan_members;

create policy "Members can read their plans"
  on public.plans for select to authenticated
  using (owner = auth.uid() or public.plan_role(id) is not null);

create policy "Signed-in people can create plans"
  on public.plans for insert to authenticated
  with check (owner = auth.uid());

create policy "Planners and door staff can save plans"
  on public.plans for update to authenticated
  using (public.plan_role(id) in ('planner', 'door'))
  with check (public.plan_role(id) in ('planner', 'door'));

create policy "Owners can delete their plans"
  on public.plans for delete to authenticated
  using (owner = auth.uid());

-- Members are added only by the owner trigger for now. Invites arrive in stage 2.
create policy "People can see memberships they share"
  on public.plan_members for select to authenticated
  using (user_id = auth.uid() or public.plan_role(plan_id) = 'planner');

-- 7. Let people delete their own account. This removes the account and every plan
--    it owns (their memberships go with them). Plans saved on a device are untouched.
create or replace function public.delete_my_account()
returns void
language plpgsql security definer
set search_path = public
as $$
begin
  if auth.uid() is null then
    raise exception 'Not signed in';
  end if;
  delete from public.plans where owner = auth.uid();
  delete from auth.users where id = auth.uid();
end
$$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- 8. Let signed-in people reach these tables through the Data API.
--    Row-level security still decides which rows they can see.
--    New Supabase projects do not grant this automatically.
grant select, insert, update, delete on table public.plans to authenticated;
grant select on table public.plan_members to authenticated;
grant execute on function public.plan_role(uuid) to authenticated;
