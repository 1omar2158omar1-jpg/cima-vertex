
-- Allow public (anonymous) read access to titles and episodes
DROP POLICY IF EXISTS "auth read titles" ON public.titles;
CREATE POLICY "public read titles" ON public.titles FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth read episodes" ON public.episodes;
CREATE POLICY "public read episodes" ON public.episodes FOR SELECT TO anon, authenticated USING (true);

-- Make videos bucket public so visitors can stream without auth
UPDATE storage.buckets SET public = true WHERE id = 'videos';

-- Public read access on storage objects in videos bucket
DROP POLICY IF EXISTS "Public read videos" ON storage.objects;
CREATE POLICY "Public read videos" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'videos');
