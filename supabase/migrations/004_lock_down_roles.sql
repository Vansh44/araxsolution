-- ============================================
-- ARAX Dashboard: Lock down roles and dashboard access
-- Run this in your Supabase SQL Editor
-- ============================================
--
-- Fixes two ways to become a Super Admin without being given the role:
--
-- 1. The new-user trigger copied `role` from the sign-up request's metadata,
--    which anyone can set when calling supabase.auth.signUp() with the public
--    anon key. Now only the very first account becomes superadmin; every
--    later account gets no profile (and so no dashboard access) unless a
--    superadmin invites it through /api/dashboard/users.
--
-- 2. "Users can update own profile" let a user update any column of their
--    own row, including `role`. That policy is removed; the one thing users
--    legitimately need (clearing must_change_password) is now a function.
--
-- It also limits reading enquiries to dashboard members, since any signed-in
-- Supabase user could previously read them.

-- 1. Helper: does the current user have a dashboard profile?
CREATE OR REPLACE FUNCTION public.is_staff()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
STABLE
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles WHERE id = auth.uid()
  );
$$;

-- 2. New-user trigger: never take the role from sign-up metadata.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Serialise concurrent sign-ups so only one can claim the first account.
  PERFORM pg_advisory_xact_lock(hashtext('arax_first_superadmin'));

  IF NOT EXISTS (SELECT 1 FROM public.profiles) THEN
    INSERT INTO public.profiles (id, email, full_name, role, must_change_password)
    VALUES (
      NEW.id,
      NEW.email,
      COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
      'superadmin',
      false
    );
  END IF;

  -- Any other new auth user gets no profile here. Invited users get theirs
  -- from the invite API route, which uses the service role.
  RETURN NEW;
END;
$$;

-- 3. Lets the setup page check whether setup is still needed. Visitors who
--    aren't signed in can't see any profile rows, so counting them always
--    returned 0 and the setup form was always shown.
CREATE OR REPLACE FUNCTION public.setup_required()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
STABLE
SET search_path = public
AS $$
  SELECT NOT EXISTS (SELECT 1 FROM public.profiles);
$$;

GRANT EXECUTE ON FUNCTION public.setup_required() TO anon, authenticated;

-- 4. Users can no longer update their own profile row directly.
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;

CREATE OR REPLACE FUNCTION public.clear_must_change_password()
RETURNS VOID
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  UPDATE public.profiles
  SET must_change_password = false
  WHERE id = auth.uid();
$$;

REVOKE EXECUTE ON FUNCTION public.clear_must_change_password() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.clear_must_change_password() TO authenticated;

-- 5. Only dashboard members can read enquiries.
DROP POLICY IF EXISTS "Authenticated users can view enquiries" ON public.enquiries;

CREATE POLICY "Staff can view enquiries"
  ON public.enquiries FOR SELECT
  USING (public.is_staff());
