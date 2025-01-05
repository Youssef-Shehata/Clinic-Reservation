exports.up = (pgm) => {
  // Create a function to validate the days array
  pgm.sql(`
    CREATE OR REPLACE FUNCTION validate_days(days SMALLINT[]) 
    RETURNS BOOLEAN AS $$
    DECLARE
      day SMALLINT;
    BEGIN
      FOREACH day IN ARRAY days LOOP
        IF day < 0 OR day > 6 THEN
          RETURN FALSE;
        END IF;
      END LOOP;
      RETURN TRUE;
    END;
    $$ LANGUAGE plpgsql;
  `);

  // Create the WorkingHours table
  pgm.createTable('WorkingHours', {
    workinghours_id: { type: 'SERIAL', notNull: true },
    branch_id: { type: 'INTEGER', notNull: true },
    doctor_id: { type: 'INTEGER', notNull: true },
    start_time: { type: 'TIME', notNull: true },
    end_time: { type: 'TIME', notNull: true },
    days: { type: 'SMALLINT[]', notNull: true },
  });

  // Add foreign key constraints
  pgm.addConstraint('WorkingHours', 'fk_workinghours_branch', {
    foreignKeys: {
      columns: 'branch_id',
      references: 'Branches(branch_id)',
      onDelete: 'CASCADE',
    },
  });

  pgm.addConstraint('WorkingHours', 'fk_workinghours_doctor', {
    foreignKeys: {
      columns: 'doctor_id',
      references: 'Doctors(doctor_id)',
      onDelete: 'CASCADE',
    },
  });

  // Add composite primary key
  pgm.addConstraint('WorkingHours', 'pk_workinghours_composite', {
    primaryKey: ['workinghours_id', 'doctor_id', 'branch_id', 'days'],
  });

  // Add check constraint using the validation function
  pgm.addConstraint('WorkingHours', 'check_days_range', {
    check: 'validate_days(days) = TRUE',
  });
};

exports.down = (pgm) => {
  // Drop the WorkingHours table
  pgm.dropTable('WorkingHours');

  // Drop the validation function
  pgm.sql('DROP FUNCTION IF EXISTS validate_days(days SMALLINT[]);');
};
