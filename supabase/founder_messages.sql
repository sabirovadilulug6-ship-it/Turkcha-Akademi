-- Optional reference migration for storing private founder chat messages in Supabase.
-- The server runs immediately using durable atomic file storage (.data/founder-chat.json)
-- without requiring this migration to be executed first.

create table if not exists public.founder_messages (
  id text primary key,
  client_msg_id text,
  thread_user_id uuid not null,
  sender_user_id uuid not null,
  sender_role text not null check (sender_role in ('student', 'founder')),
  sender_name text not null,
  sender_email text not null,
  body text not null check (char_length(body) between 1 and 2000),
  read_by_founder boolean not null default false,
  read_by_student boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_founder_messages_thread
  on public.founder_messages (thread_user_id, created_at);

alter table public.founder_messages enable row level security;

-- Students can only read and insert into their own thread
drop policy if exists "founder_messages_student_read" on public.founder_messages;
create policy "founder_messages_student_read" on public.founder_messages
  for select using (
    auth.uid() = thread_user_id
    or lower(coalesce(auth.jwt() ->> 'email', '')) = 'sabirovadilnoza2005@gmail.com'
  );

drop policy if exists "founder_messages_student_insert" on public.founder_messages;
create policy "founder_messages_student_insert" on public.founder_messages
  for insert with check (
    (auth.uid() = thread_user_id and auth.uid() = sender_user_id and sender_role = 'student')
    or (
      lower(coalesce(auth.jwt() ->> 'email', '')) = 'sabirovadilnoza2005@gmail.com'
      and auth.uid() = sender_user_id
      and sender_role = 'founder'
    )
  );
