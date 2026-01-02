-- Update handle_new_user to also assign default editor role
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data ->> 'full_name')
  ON CONFLICT (user_id) DO NOTHING;

  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'editor')
  ON CONFLICT (user_id, role) DO NOTHING;

  RETURN NEW;
END;
$$;

-- Backfill missing roles for existing users
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'editor'
FROM auth.users
WHERE id NOT IN (SELECT user_id FROM public.user_roles)
ON CONFLICT DO NOTHING;

-- Allow authenticated users to insert their own editor role if missing
DROP POLICY IF EXISTS "Users can insert their own editor role" ON public.user_roles;
CREATE POLICY "Users can insert their own editor role"
ON public.user_roles FOR INSERT
WITH CHECK (auth.uid() = user_id AND role = 'editor');
