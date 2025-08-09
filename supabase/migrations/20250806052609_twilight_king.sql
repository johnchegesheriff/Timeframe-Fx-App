/*
  # Add Course Reviews System

  1. New Tables
    - `course_reviews`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references profiles)
      - `course_id` (uuid, references courses)
      - `rating` (integer, 1-5)
      - `comment` (text)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `course_reviews` table
    - Add policies for users to manage their own reviews
    - Add policy for public to read published reviews
*/

CREATE TABLE IF NOT EXISTS course_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  course_id uuid REFERENCES courses(id) ON DELETE CASCADE,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, course_id)
);

ALTER TABLE course_reviews ENABLE ROW LEVEL SECURITY;

-- Users can create reviews for courses they're enrolled in
CREATE POLICY "Users can create reviews for enrolled courses"
  ON course_reviews
  FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = user_id AND
    EXISTS (
      SELECT 1 FROM course_enrollments 
      WHERE user_id = auth.uid() AND course_id = course_reviews.course_id
    )
  );

-- Users can update their own reviews
CREATE POLICY "Users can update own reviews"
  ON course_reviews
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Users can delete their own reviews
CREATE POLICY "Users can delete own reviews"
  ON course_reviews
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Anyone can read reviews
CREATE POLICY "Anyone can read reviews"
  ON course_reviews
  FOR SELECT
  TO public
  USING (true);

-- Insert some sample reviews
INSERT INTO course_reviews (user_id, course_id, rating, comment) VALUES
  ((SELECT id FROM profiles WHERE email = 'student@example.com'), 
   (SELECT id FROM courses WHERE title = 'Forex Trading Masterclass'), 
   5, 'Excellent course! Really helped me understand the fundamentals of forex trading.'),
  ((SELECT id FROM profiles WHERE email = 'student@example.com'), 
   (SELECT id FROM courses WHERE title = 'Advanced Price Action'), 
   4, 'Great content, but could use more practical examples.'),
  ((SELECT id FROM profiles WHERE email = 'admin@example.com'), 
   (SELECT id FROM courses WHERE title = 'Crypto Trading Fundamentals'), 
   5, 'Comprehensive coverage of cryptocurrency trading strategies.');