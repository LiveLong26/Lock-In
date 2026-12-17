-- RepForge private per-account workout storage.
-- Run this entire file once in Supabase SQL Editor.
create table if not exists public.user_workout_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plans jsonb not null default '[]'::jsonb,
  workouts jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.user_workout_data enable row level security;
drop policy if exists "Users can read own workout data" on public.user_workout_data;
drop policy if exists "Users can insert own workout data" on public.user_workout_data;
drop policy if exists "Users can update own workout data" on public.user_workout_data;
create policy "Users can read own workout data" on public.user_workout_data for select using (auth.uid() = user_id);
create policy "Users can insert own workout data" on public.user_workout_data for insert with check (auth.uid() = user_id);
create policy "Users can update own workout data" on public.user_workout_data for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
