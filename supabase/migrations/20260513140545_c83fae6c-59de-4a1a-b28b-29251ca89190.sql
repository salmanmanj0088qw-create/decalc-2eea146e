CREATE TABLE public.incorrect_answer_reports (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  equation TEXT NOT NULL,
  final_answer TEXT,
  page_path TEXT,
  note TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.incorrect_answer_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a report"
  ON public.incorrect_answer_reports
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    length(equation) > 0
    AND length(equation) < 4000
    AND (note IS NULL OR length(note) < 4000)
  );