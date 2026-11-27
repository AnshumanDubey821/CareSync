-- Flyway Migration V8: Enhance Google Places SKU tracking and allow rebooking cancelled appointment slots

-- 1. Add granular SKU counters to google_places_usage table
ALTER TABLE google_places_usage
    ADD COLUMN IF NOT EXISTS text_search_count BIGINT NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS details_count BIGINT NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS photo_count BIGINT NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS nearby_search_count BIGINT NOT NULL DEFAULT 0;

-- 2. Drop the unconditional unique constraint on appointment slots if present
ALTER TABLE appointments DROP CONSTRAINT IF EXISTS uk_doctor_slot;

-- 3. Add partial unique index that only enforces slot uniqueness for active (non-cancelled) appointments
CREATE UNIQUE INDEX IF NOT EXISTS uk_doctor_active_slot
    ON appointments (doctor_id, appointment_date, start_time)
    WHERE status != 'CANCELLED';
