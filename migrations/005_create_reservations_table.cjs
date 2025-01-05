exports.up = (pgm) => {
  // Create the reservations table
  pgm.createTable('reservations', {
    session_id: {
      type: 'INTEGER',
      notNull: true,
      references: 'sessions(session_id)', 
      onDelete: 'CASCADE',
    },
    doctor_id: {
      type: 'INTEGER',
      notNull: true,
      references: 'doctors(doctor_id)', 
      onDelete: 'CASCADE',
    },
    branch_id: {
      type: 'INTEGER',
      notNull: true,
      references: 'branches(branch_id)',
      onDelete: 'CASCADE',
    },
    date: {
      type: 'DATE',
      notNull: true,
    },
    time: {
      type: 'TIMESTAMP',
      notNull: true,
    },
  });

  pgm.addConstraint('reservations', 'chk_time_interval', {
    check: `EXTRACT(MINUTE FROM time) IN (0, 30) AND EXTRACT(SECOND FROM time) = 0`,
  });

  pgm.addConstraint('reservations', 'pk_reservations_composite', {
    primaryKey: ['session_id', 'doctor_id', 'branch_id', 'date', 'time'],
  });
};

exports.down = (pgm) => {
  pgm.dropTable('reservations');
};
