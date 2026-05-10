-- ============================================
-- ARAX Dashboard: Fix infinite recursion in profiles RLS
-- Run this in your Supabase SQL Editor
-- ============================================

-- The problem: RLS policies on "profiles" that do
--   EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'superadmin')
-- cause infinite recursion because that sub-query also triggers RLS on profiles.
--
-- The fix: Create a SECURITY DEFINER function that bypasses RLS to check the role,
-- then use that function in all policies.

-- Step 1: Create a helper function (SECURITY DEFINER bypasses RLS)
CREATE OR REPLACE FUNCTION public.is_superadmin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'superadmin'
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Step 2: Drop the broken policies
DROP POLICY IF EXISTS "Superadmins can view all profiles" ON public.profiles;
DROP POLICY IF EXISTS "Superadmins can insert profiles" ON public.profiles;
DROP POLICY IF EXISTS "Superadmins can delete profiles" ON public.profiles;

-- Step 3: Recreate them using the helper function (no recursion)
CREATE POLICY "Superadmins can view all profiles"
  ON public.profiles FOR SELECT
  USING (public.is_superadmin());

CREATE POLICY "Superadmins can insert profiles"
  ON public.profiles FOR INSERT
  WITH CHECK (public.is_superadmin());

CREATE POLICY "Superadmins can delete profiles"
  ON public.profiles FOR DELETE
  USING (public.is_superadmin());

-- Step 4: Also fix the enquiries policies that reference profiles (not strictly
-- recursive since they're on a different table, but better to be consistent)
DROP POLICY IF EXISTS "Superadmins can update enquiries" ON public.enquiries;
DROP POLICY IF EXISTS "Superadmins can delete enquiries" ON public.enquiries;

CREATE POLICY "Superadmins can update enquiries"
  ON public.enquiries FOR UPDATE
  USING (public.is_superadmin());

CREATE POLICY "Superadmins can delete enquiries"
  ON public.enquiries FOR DELETE
  USING (public.is_superadmin());
