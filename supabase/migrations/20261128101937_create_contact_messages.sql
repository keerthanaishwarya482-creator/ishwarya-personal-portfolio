/*
# Create contact_messages table

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key, default random)
  - `name` (text, not null) — visitor's full name
  - `email` (text, not null) — visitor's email address for reply
  - `subject` (text, not null) — message subject line
  - `message` (text, not null) — the message body
  - `created_at` (timestamp, default now)
2. Security
- Enable Row Level Security on `contact_messages`.
- Grant INSERT to `anon` and `authenticated` only (visitors submit the form; nothing is read through the public API).
- Column-restricted INSERT grant so visitors can never set or read other columns.
- Single INSERT policy allows any visitor to submit a message, but they can never read, update or delete messages — those stay private to the portfolio owner.
3. Notes
- This is a single-tenant portfolio with no sign-in, so the policy targets `anon, authenticated`.
- SELECT / UPDATE / DELETE are deliberately not granted to public roles.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, subject, message) ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit a contact message" ON contact_messages;

CREATE POLICY "Anyone can submit a contact message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);
