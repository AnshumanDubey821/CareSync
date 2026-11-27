-- Flyway Migration V9: optional doctor headshot URL.
-- Nullable on purpose: existing doctors keep NULL (the UI renders an initials tile) so no
-- placeholder portrait is ever attributed to a real clinician. Demo portraits are seeded
-- by DevDataSeeder in non-prod profiles only.
ALTER TABLE doctors ADD COLUMN IF NOT EXISTS profile_image_url VARCHAR(500);
