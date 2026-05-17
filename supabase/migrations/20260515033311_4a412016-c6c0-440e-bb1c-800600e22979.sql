
DROP POLICY IF EXISTS "public read posters" ON storage.objects;
CREATE POLICY "public read posters" ON storage.objects
  FOR SELECT TO anon, authenticated
  USING (bucket_id = 'posters');
