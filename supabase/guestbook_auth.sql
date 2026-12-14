alter table public.guestbook_entries
  add column if not exists user_id uuid references auth.users(id) on delete set null;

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

grant update, delete on public.guestbook_entries to authenticated;
revoke update, delete on public.guestbook_entries from anon;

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
