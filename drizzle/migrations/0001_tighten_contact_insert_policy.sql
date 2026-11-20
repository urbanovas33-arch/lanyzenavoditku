DROP POLICY IF EXISTS "Anyone can submit a contact form" ON public.contact_submissions;
CREATE POLICY "Anyone can submit a valid contact form" ON public.contact_submissions
FOR INSERT TO anon
WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 200
  AND char_length(dog_name) <= 200
  AND char_length(training) <= 100
  AND char_length(message) <= 2000
);