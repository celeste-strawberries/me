create table if not exists public.guestbook_entries (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'Anonymous'
    check (char_length(name) <= 40),
  text text not null
    check (char_length(btrim(text)) between 1 and 280),
  created_at timestamptz not null default now()
);

alter table public.guestbook_entries enable row level security;

grant usage on schema public to anon, authenticated;
grant select, insert on public.guestbook_entries to anon, authenticated;
revoke update, delete on public.guestbook_entries from anon, authenticated;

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
  );
