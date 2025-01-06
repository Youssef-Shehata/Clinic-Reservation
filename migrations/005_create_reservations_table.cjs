exports.up = (pgm) => {
    pgm.createTable('reservations', {
        id: {
            type: 'SERIAL',
            notNull: true,
        },
        workinghours_id: {
            type: 'INTEGER',
            notNull: true,
            references: 'workinghours(id)',
            onDelete: 'CASCADE',
        },
        session_id: {
            type: 'INTEGER',
            notNull: true,
            references: 'sessions(id)',
            onDelete: 'CASCADE',
        },
        date: {
            type: 'DATE',
            notNull: true,
        },
        time: {
            type: 'TIME',
            notNull: true,
        },
    });
    pgm.addConstraint('reservations', 'reservations_date_time_unique', {
        unique: ['workinghours_id','date', 'time'],
    });

    pgm.addConstraint('reservations', 'chk_time_interval', {
        check: `EXTRACT(MINUTE FROM time) IN (0, 30) AND EXTRACT(SECOND FROM time) = 0`,
    });
};

exports.down = (pgm) => {
    pgm.dropTable('reservations');
};
