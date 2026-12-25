create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  plan text not null default 'Free',
  created_at timestamptz default now()
);
create table if not exists experiences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  audience text not null, headline text not null, output text not null,
  created_at timestamptz default now()
);
create index on experiences (user_id, created_at desc);
alter table profiles enable row level security;
alter table experiences enable row level security;
create policy "own profile read" on profiles for select using (auth.uid() = id);
-- plan changes only via service role after verified payment (no update policy)
create policy "own experiences" on experiences for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
