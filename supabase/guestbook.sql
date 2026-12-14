create table if not exists public.guestbook_entries (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'Anonymous'
    check (char_length(name) <= 40),
  text text not null
    check (char_length(btrim(text)) between 1 and 280),
  created_at timestamptz not null default now(),
  user_id uuid references auth.users(id) on delete set null
);

alter table public.guestbook_entries
  add column if not exists user_id uuid references auth.users(id) on delete set null;
alter table public.guestbook_entries enable row level security;

grant usage on schema public to anon, authenticated;
grant select, insert on public.guestbook_entries to anon, authenticated;
revoke update, delete on public.guestbook_entries from anon, authenticated;
grant update, delete on public.guestbook_entries to authenticated;

create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create or replace function private.is_guestbook_owner()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from auth.users as account
    where account.id = (select auth.uid())
      and lower(account.email) = 'ahmedridha.lazhari@esprit.tn'
      and account.email_confirmed_at is not null
      and (select auth.jwt() -> 'app_metadata' ->> 'provider') in ('google', 'github')
  );
$$;

revoke all on function private.is_guestbook_owner() from public, anon;
grant execute on function private.is_guestbook_owner() to authenticated;

drop policy if exists "Guestbook entries are public" on public.guestbook_entries;
create policy "Guestbook entries are public"
  on public.guestbook_entries
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Anyone can add a guestbook entry" on public.guestbook_entries;
create policy "Anyone can add a guestbook entry"
  on public.guestbook_entries
  for insert
  to anon, authenticated
  with check (
    char_length(btrim(name)) between 1 and 40
    and char_length(btrim(text)) between 1 and 280
    and (user_id is null or user_id = (select auth.uid()))
  );

drop policy if exists "Authors and owner can update guestbook entries" on public.guestbook_entries;
create policy "Authors and owner can update guestbook entries"
  on public.guestbook_entries
  for update
  to authenticated
  using (
    user_id = (select auth.uid())
    or (select private.is_guestbook_owner())
  )
  with check (
    user_id = (select auth.uid())
    or (select private.is_guestbook_owner())
  );

drop policy if exists "Authors and owner can delete guestbook entries" on public.guestbook_entries;
create policy "Authors and owner can delete guestbook entries"
  on public.guestbook_entries
  for delete
  to authenticated
  using (
    user_id = (select auth.uid())
    or (select private.is_guestbook_owner())
  );
