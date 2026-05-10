-- ============================================
-- ARAX Dashboard: Initial Schema
-- Run this in your Supabase SQL Editor
-- ============================================

-- 1. Create the profiles table (extends auth.users)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('superadmin', 'admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Create the enquiries table
CREATE TABLE public.enquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT NOT NULL ,
  job_title TEXT NOT NULL ,
  country TEXT NOT NULL ,
  phone TEXT DEFAULT '',
  reason TEXT NOT NULL ,
  industry TEXT NOT NULL ,
  assets TEXT DEFAULT '',
  data_method TEXT DEFAULT '',
  message TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'resolved', 'closed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

-- 4. RLS Policies for profiles

-- Authenticated users can read their own profile
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

-- Superadmins can view all profiles
CREATE POLICY "Superadmins can view all profiles"
  ON public.profiles FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'superadmin'
    )
  );

-- Superadmins can insert profiles (when creating new users)
CREATE POLICY "Superadmins can insert profiles"
  ON public.profiles FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'superadmin'
    )
  );

-- Superadmins can delete profiles
CREATE POLICY "Superadmins can delete profiles"
  ON public.profiles FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'superadmin'
    )
  );

-- 5. RLS Policies for enquiries

-- All authenticated users can view enquiries
CREATE POLICY "Authenticated users can view enquiries"
  ON public.enquiries FOR SELECT
  USING (auth.role() = 'authenticated');

-- Superadmins can update enquiries
CREATE POLICY "Superadmins can update enquiries"
  ON public.enquiries FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'superadmin'
    )
  );

-- Superadmins can delete enquiries
CREATE POLICY "Superadmins can delete enquiries"
  ON public.enquiries FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'superadmin'
    )
  );

-- Service role can insert enquiries (bypasses RLS, but good to have a policy too)
CREATE POLICY "Service role can insert enquiries"
  ON public.enquiries FOR INSERT
  WITH CHECK (true);

-- 6. Create a trigger to auto-create a profile when a new user signs up
-- (Only used for the setup flow; normal user creation goes through the API)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'role', 'admin')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 7. Create indexes for common queries
CREATE INDEX idx_enquiries_created_at ON public.enquiries(created_at DESC);
CREATE INDEX idx_enquiries_status ON public.enquiries(status);
CREATE INDEX idx_profiles_role ON public.profiles(role);
