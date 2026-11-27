-- V12: Seed recurring weekly doctor availability schedules across Monday - Sunday
-- Ensures all doctors have dynamically generated available time slots on any date.

INSERT INTO doctor_availabilities (
    doctor_id,
    available_date,
    day_of_week,
    start_time,
    end_time,
    slot_duration_minutes,
    active,
    created_at,
    updated_at
)
SELECT 
    d.id,
    NULL,
    s.day_of_week,
    s.start_time,
    s.end_time,
    CASE 
        WHEN d.id % 3 = 0 THEN 15 
        WHEN d.id % 3 = 1 THEN 30 
        ELSE 45 
    END,
    true,
    NOW(),
    NOW()
FROM doctors d
CROSS JOIN (
    SELECT 'MONDAY' as day_of_week, '09:00:00'::time as start_time, '13:00:00'::time as end_time
    UNION ALL SELECT 'MONDAY', '14:00:00'::time, '17:00:00'::time
    UNION ALL SELECT 'TUESDAY', '09:00:00'::time, '13:00:00'::time
    UNION ALL SELECT 'TUESDAY', '14:00:00'::time, '17:00:00'::time
    UNION ALL SELECT 'WEDNESDAY', '09:00:00'::time, '13:00:00'::time
    UNION ALL SELECT 'WEDNESDAY', '14:00:00'::time, '17:00:00'::time
    UNION ALL SELECT 'THURSDAY', '09:00:00'::time, '13:00:00'::time
    UNION ALL SELECT 'THURSDAY', '14:00:00'::time, '17:00:00'::time
    UNION ALL SELECT 'FRIDAY', '09:00:00'::time, '13:00:00'::time
    UNION ALL SELECT 'FRIDAY', '14:00:00'::time, '17:00:00'::time
    UNION ALL SELECT 'SATURDAY', '09:00:00'::time, '13:00:00'::time
    UNION ALL SELECT 'SATURDAY', '14:00:00'::time, '17:00:00'::time
    UNION ALL SELECT 'SUNDAY', '10:00:00'::time, '14:00:00'::time
) s
WHERE NOT EXISTS (
    SELECT 1 FROM doctor_availabilities da
    WHERE da.doctor_id = d.id 
      AND da.available_date IS NULL 
      AND da.day_of_week = s.day_of_week
      AND da.start_time = s.start_time
      AND da.end_time = s.end_time
      AND da.active = true
);
