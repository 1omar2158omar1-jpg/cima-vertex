
-- Roles enum and table
create type public.app_role as enum ('admin', 'user');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text,
  created_at timestamptz not null default now()
);

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role app_role not null,
  unique (user_id, role)
);

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

-- Content type
create type public.content_type as enum ('movie', 'series');

create table public.titles (
  id uuid primary key default gen_random_uuid(),
  type content_type not null,
  title text not null,
  description text,
  year int,
  poster_url text,
  backdrop_url text,
  video_url text, -- only for movies; null for series
  quality text, -- e.g. 720p, 1080p
  genres text[] default '{}',
  duration_minutes int,
  is_featured boolean not null default false,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.episodes (
  id uuid primary key default gen_random_uuid(),
  title_id uuid not null references public.titles(id) on delete cascade,
  season int not null default 1,
  episode_number int not null,
  name text,
  video_url text not null,
  duration_minutes int,
  created_at timestamptz not null default now(),
  unique (title_id, season, episode_number)
);

alter table public.titles enable row level security;
alter table public.episodes enable row level security;

-- RLS: any authenticated user can read everything
create policy "auth read profiles" on public.profiles for select to authenticated using (true);
create policy "self update profile" on public.profiles for update to authenticated using (auth.uid() = id);

create policy "auth read roles" on public.user_roles for select to authenticated using (true);
create policy "admin manage roles" on public.user_roles for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

create policy "auth read titles" on public.titles for select to authenticated using (true);
create policy "admin manage titles" on public.titles for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

create policy "auth read episodes" on public.episodes for select to authenticated using (true);
create policy "admin manage episodes" on public.episodes for all to authenticated
  using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

-- updated_at trigger
create or replace function public.tg_set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

create trigger titles_updated_at before update on public.titles
for each row execute function public.tg_set_updated_at();

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, username, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'display_name', new.raw_user_meta_data->>'username', split_part(new.email, '@', 1))
  );
  return new;
end $$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- Storage buckets
insert into storage.buckets (id, name, public) values ('posters', 'posters', true) on conflict do nothing;
insert into storage.buckets (id, name, public) values ('videos', 'videos', false) on conflict do nothing;

-- Storage policies
create policy "public read posters" on storage.objects for select using (bucket_id = 'posters');
create policy "admin write posters" on storage.objects for insert to authenticated
  with check (bucket_id = 'posters' and public.has_role(auth.uid(), 'admin'));
create policy "admin update posters" on storage.objects for update to authenticated
  using (bucket_id = 'posters' and public.has_role(auth.uid(), 'admin'));
create policy "admin delete posters" on storage.objects for delete to authenticated
  using (bucket_id = 'posters' and public.has_role(auth.uid(), 'admin'));

create policy "auth read videos" on storage.objects for select to authenticated
  using (bucket_id = 'videos');
create policy "admin write videos" on storage.objects for insert to authenticated
  with check (bucket_id = 'videos' and public.has_role(auth.uid(), 'admin'));
create policy "admin update videos" on storage.objects for update to authenticated
  using (bucket_id = 'videos' and public.has_role(auth.uid(), 'admin'));
create policy "admin delete videos" on storage.objects for delete to authenticated
  using (bucket_id = 'videos' and public.has_role(auth.uid(), 'admin'));
