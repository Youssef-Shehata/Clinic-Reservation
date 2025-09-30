exports.up = (pgm) => {
  pgm.createTable('users', {
    id: { type: 'SERIAL', primaryKey: true },
    google_id: { type: 'VARCHAR(255)', unique: true },
    email: { type: 'VARCHAR(100)', notNull: true, unique: true },
    first_name: { type: 'VARCHAR(50)', notNull: true },
    last_name: { type: 'VARCHAR(100)', notNull: true },
    role: { type: 'VARCHAR(20)', notNull: true, default: 'patient' }, // patient or doctor
    created_at: { type: 'TIMESTAMP', default: pgm.func('CURRENT_TIMESTAMP') },
  });
};

exports.down = (pgm) => {
  pgm.dropTable('users');
};