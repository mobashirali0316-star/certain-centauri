-- Supabase Database Schema for RentDivider
-- Run this in the SQL Editor of your Supabase project.

-- 1. Create Profiles Table (Linked to auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  updated_at timestamp with time zone,
  username text unique,
  full_name text,
  avatar_url text,
  constraint username_length check (char_length(username) >= 3)
);

-- Enable RLS for Profiles
alter table public.profiles enable row level security;

create policy "Public profiles are viewable by everyone." on public.profiles
  for select using (true);

create policy "Users can insert their own profile." on public.profiles
  for insert with check (auth.uid() = id);

create policy "Users can update their own profile." on public.profiles
  for update using (auth.uid() = id);

-- 2. Create Calculations Table
create table public.calculations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade not null,
  title text not null,
  currency text not null default '$',
  rent_amount numeric(12, 2) not null,
  utilities numeric(12, 2) not null default 0.00,
  roommates jsonb not null,
  individual_shares jsonb not null,
  calculation_method text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for Calculations
alter table public.calculations enable row level security;

create policy "Users can view their own calculations." on public.calculations
  for select using (auth.uid() = user_id);

create policy "Users can insert their own calculations." on public.calculations
  for insert with check (auth.uid() = user_id);

create policy "Users can update their own calculations." on public.calculations
  for update using (auth.uid() = user_id);

create policy "Users can delete their own calculations." on public.calculations
  for delete using (auth.uid() = user_id);

-- 3. Trigger to Update Calculations updated_at timestamp
create or replace function public.handle_update_timestamp()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger on_calculation_updated
  before update on public.calculations
  for each row execute procedure public.handle_update_timestamp();

-- 4. Trigger to Create Profile on User Signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url, username)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', ''),
    coalesce(new.raw_user_meta_data->>'avatar_url', ''),
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1) || '_' || substr(md5(random()::text), 1, 5))
  );
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
