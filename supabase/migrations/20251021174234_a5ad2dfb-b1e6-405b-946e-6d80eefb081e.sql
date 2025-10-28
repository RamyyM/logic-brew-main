-- Create universities table
CREATE TABLE public.universities (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  location TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create students table
CREATE TABLE public.students (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  university_id UUID REFERENCES public.universities(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create courses table
CREATE TABLE public.courses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  instructor TEXT NOT NULL,
  category TEXT NOT NULL,
  schedule TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create student_courses junction table (many-to-many)
CREATE TABLE public.student_courses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  enrolled_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(student_id, course_id)
);

-- Enable Row Level Security
ALTER TABLE public.universities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_courses ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (since this is a campus management system)
CREATE POLICY "Universities are viewable by everyone"
  ON public.universities FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert universities"
  ON public.universities FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update universities"
  ON public.universities FOR UPDATE
  USING (true);

CREATE POLICY "Anyone can delete universities"
  ON public.universities FOR DELETE
  USING (true);

CREATE POLICY "Students are viewable by everyone"
  ON public.students FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert students"
  ON public.students FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update students"
  ON public.students FOR UPDATE
  USING (true);

CREATE POLICY "Anyone can delete students"
  ON public.students FOR DELETE
  USING (true);

CREATE POLICY "Courses are viewable by everyone"
  ON public.courses FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert courses"
  ON public.courses FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update courses"
  ON public.courses FOR UPDATE
  USING (true);

CREATE POLICY "Anyone can delete courses"
  ON public.courses FOR DELETE
  USING (true);

CREATE POLICY "Student courses are viewable by everyone"
  ON public.student_courses FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert student courses"
  ON public.student_courses FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can delete student courses"
  ON public.student_courses FOR DELETE
  USING (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_students_updated_at
  BEFORE UPDATE ON public.students
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_courses_updated_at
  BEFORE UPDATE ON public.courses
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Insert some sample data
INSERT INTO public.universities (name, location) VALUES
  ('Université Abdelhamid Mehri Constantine 2', 'Constantine, Algérie'),
  ('Université des Frères Mentouri Constantine 1', 'Constantine, Algérie'),
  ('Université de Batna 2', 'Batna, Algérie');

INSERT INTO public.students (first_name, last_name, email, university_id) VALUES
  ('Ahmed', 'Benali', 'ahmed.benali@email.dz', (SELECT id FROM public.universities LIMIT 1)),
  ('Fatima', 'Khelifi', 'fatima.khelifi@email.dz', (SELECT id FROM public.universities LIMIT 1)),
  ('Karim', 'Messaoudi', 'karim.messaoudi@email.dz', (SELECT id FROM public.universities LIMIT 1));

INSERT INTO public.courses (name, instructor, category, schedule) VALUES
  ('Software Development Engineering', 'Dr. Samir Brahim', 'Informatique', '2025-01-15 09:00:00+00'),
  ('Data Science Fundamentals', 'Prof. Amina Bouaziz', 'Data Science', '2025-01-16 14:00:00+00'),
  ('Artificial Intelligence', 'Dr. Youcef Mansouri', 'IA', '2025-01-17 10:00:00+00'),
  ('Database Management Systems', 'Prof. Leila Zerrouki', 'Informatique', '2025-01-18 11:00:00+00');