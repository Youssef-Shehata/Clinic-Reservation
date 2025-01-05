exports.up = (pgm) => {
  pgm.createTable('doctors', {
    doctor_id: { type: 'SERIAL', primaryKey: true },
    first_name: { type: 'VARCHAR(50)', notNull: true },
    last_name: { type: 'VARCHAR(100)', notNull: true }, 
    img_url: { type: 'VARCHAR(255)', notNull: true }, 
    email: { type: 'VARCHAR(100)', notNull: true, unique: true },
    phone_number: { type: 'VARCHAR(20)', notNull: true, unique: true }, 
    password: { type: 'VARCHAR(255)', notNull: true },
    created_at: { type: 'TIMESTAMP', default: pgm.func('CURRENT_TIMESTAMP') },
  });

};

exports.down = (pgm) => {
  pgm.dropTable('doctors');
};
