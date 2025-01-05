exports.up = (pgm) => {
  pgm.sql(`
    CREATE OR REPLACE FUNCTION notify_reservations_change()
    RETURNS TRIGGER AS $$
    BEGIN
      IF TG_OP = 'INSERT' THEN
        PERFORM pg_notify('reservations_change', 'INSERT');
      ELSIF TG_OP = 'UPDATE' THEN
        PERFORM pg_notify('reservations_change', 'UPDATE');
      ELSIF TG_OP = 'DELETE' THEN
        PERFORM pg_notify('reservations_change', 'DELETE');
      END IF;
      RETURN NULL;
    END;
    $$ LANGUAGE plpgsql;
  `);

  pgm.sql(`
    CREATE TRIGGER reservations_insert_trigger
    AFTER INSERT ON reservations
    FOR EACH ROW
    EXECUTE FUNCTION notify_reservations_change();
  `);

  pgm.sql(`
    CREATE TRIGGER reservations_update_trigger
    AFTER UPDATE ON reservations
    FOR EACH ROW
    EXECUTE FUNCTION notify_reservations_change();
  `);

  pgm.sql(`
    CREATE TRIGGER reservations_delete_trigger
    AFTER DELETE ON reservations
    FOR EACH ROW
    EXECUTE FUNCTION notify_reservations_change();
  `);
};

exports.down = (pgm) => {
  pgm.sql('DROP TRIGGER IF EXISTS reservations_insert_trigger ON reservations;');
  pgm.sql('DROP TRIGGER IF EXISTS reservations_update_trigger ON reservations;');
  pgm.sql('DROP TRIGGER IF EXISTS reservations_delete_trigger ON reservations;');

  pgm.sql('DROP FUNCTION IF EXISTS notify_reservations_change();');
};
