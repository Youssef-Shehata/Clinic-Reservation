exports.up = (pgm) => {
  // Create a function to send notifications
  pgm.sql(`
    CREATE OR REPLACE FUNCTION notify_workinghours_change()
    RETURNS TRIGGER AS $$
    BEGIN
      IF TG_OP = 'INSERT' THEN
        PERFORM pg_notify('working_hours_change', json_build_object(
          'operation', 'INSERT',
          'workinghours_id', NEW.workinghours_id,
          'branch_id', NEW.branch_id,
          'doctor_id', NEW.doctor_id,
          'start_time', NEW.start_time,
          'end_time', NEW.end_time,
          'day', NEW.day
        )::text);
      ELSIF TG_OP = 'UPDATE' THEN
        PERFORM pg_notify('working_hours_change', json_build_object(
          'operation', 'UPDATE',
          'workinghours_id', NEW.workinghours_id,
          'branch_id', NEW.branch_id,
          'doctor_id', NEW.doctor_id,
          'start_time', NEW.start_time,
          'end_time', NEW.end_time,
          'day', NEW.day,
          'old_workinghours_id', OLD.workinghours_id,
          'old_branch_id', OLD.branch_id,
          'old_doctor_id', OLD.doctor_id,
          'old_start_time', OLD.start_time,
          'old_end_time', OLD.end_time,
          'old_day', OLD.day
        )::text);
      ELSIF TG_OP = 'DELETE' THEN
        PERFORM pg_notify('working_hours_change', json_build_object(
          'operation', 'DELETE',
          'workinghours_id', OLD.workinghours_id,
          'branch_id', OLD.branch_id,
          'doctor_id', OLD.doctor_id,
          'start_time', OLD.start_time,
          'end_time', OLD.end_time,
          'day', OLD.day
        )::text);
      END IF;
      RETURN NULL;
    END;
    $$ LANGUAGE plpgsql;
  `);

  // Add triggers to the workinghours table
  pgm.sql(`
    CREATE TRIGGER workinghours_insert_trigger
    AFTER INSERT ON workinghours
    FOR EACH ROW
    EXECUTE FUNCTION notify_workinghours_change();
  `);

  pgm.sql(`
    CREATE TRIGGER workinghours_update_trigger
    AFTER UPDATE ON workinghours
    FOR EACH ROW
    EXECUTE FUNCTION notify_workinghours_change();
  `);

  pgm.sql(`
    CREATE TRIGGER workinghours_delete_trigger
    AFTER DELETE ON workinghours
    FOR EACH ROW
    EXECUTE FUNCTION notify_workinghours_change();
  `);
};

exports.down = (pgm) => {
  // Drop the triggers
  pgm.sql('DROP TRIGGER IF EXISTS workinghours_insert_trigger ON workinghours;');
  pgm.sql('DROP TRIGGER IF EXISTS workinghours_update_trigger ON workinghours;');
  pgm.sql('DROP TRIGGER IF EXISTS workinghours_delete_trigger ON workinghours;');

  // Drop the function
  pgm.sql('DROP FUNCTION IF EXISTS notify_workinghours_change();');
};
