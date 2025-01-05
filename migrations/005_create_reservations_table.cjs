exports.up = (pgm) => {
  pgm.createTable('reservations', {
    id : {
      type: 'INTEGER',
      notNull: true,
      references: 'sessions(id)', 
      onDelete: 'CASCADE',
    },
    doctor_id: {
      type: 'INTEGER',
      notNull: true,
      references: 'doctors(id)', 
      onDelete: 'CASCADE',
    },
    branch_id: {
      type: 'INTEGER',
      notNull: true,
      references: 'branches(id)',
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
