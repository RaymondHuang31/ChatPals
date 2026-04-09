create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text check (role in ('student', 'teacher')),
  age_group text check (age_group in ('preschool', 'primary', 'middle', 'high', 'adult')),
  created_at timestamptz not null default now()
);

create table if not exists public.student_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  age_group text check (age_group in ('preschool', 'primary', 'middle', 'high', 'adult')),
  teacher_persona_id text not null,
  subject text not null,
  style text not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subject text not null,
  description text,
  age_group text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid references public.courses(id) on delete cascade,
  title text not null,
  content text,
  duration_minutes int default 10,
  created_at timestamptz not null default now()
);

create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  quiz_key text not null,
  score int not null,
  total_questions int not null,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.student_preferences enable row level security;
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.quiz_attempts enable row level security;

create policy "users can read own profile"
on public.profiles
for select
using (auth.uid() = id);

create policy "users can upsert own profile"
on public.profiles
for insert
with check (auth.uid() = id);

create policy "users can update own profile"
on public.profiles
for update
using (auth.uid() = id);

create policy "users can read own preferences"
on public.student_preferences
for select
using (auth.uid() = user_id);

create policy "users can insert own preferences"
on public.student_preferences
for insert
with check (auth.uid() = user_id);

create policy "users can update own preferences"
on public.student_preferences
for update
using (auth.uid() = user_id);

create policy "authenticated users can read courses"
on public.courses
for select
to authenticated
using (true);

create policy "authenticated users can read lessons"
on public.lessons
for select
to authenticated
using (true);

create policy "users can read own quiz attempts"
on public.quiz_attempts
for select
using (auth.uid() = user_id);

create policy "users can insert own quiz attempts"
on public.quiz_attempts
for insert
with check (auth.uid() = user_id);
