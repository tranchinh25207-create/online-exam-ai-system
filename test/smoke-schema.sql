
SHOW TABLES LIKE 'proctor_%';

SELECT TABLE_NAME
FROM information_schema.TABLES
WHERE TABLE_SCHEMA = DATABASE()
  AND TABLE_NAME IN (
    'users',
    'subjects',
    'assignments',
    'exams',
    'exam_attempts',
    'proctor_sessions',
    'proctor_events',
    'proctor_evidence_clips'
  );
