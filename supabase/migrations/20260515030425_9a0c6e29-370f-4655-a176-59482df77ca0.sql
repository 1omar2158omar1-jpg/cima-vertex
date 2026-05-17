
alter function public.tg_set_updated_at() set search_path = public;
alter function public.handle_new_user() set search_path = public;

revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.tg_set_updated_at() from public, anon, authenticated;

-- Restrict listing of posters bucket (still publicly readable by direct URL)
drop policy if exists "public read posters" on storage.objects;
create policy "public read posters" on storage.objects for select
  using (bucket_id = 'posters' and (storage.foldername(name))[1] is not null);
