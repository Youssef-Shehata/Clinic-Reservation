exports.up = (pgm) => {
  pgm.createTable('sessions', {
    session_id: { type: 'SERIAL', primaryKey: true },
    session_type: { type: 'VARCHAR(20)', notNull: true },
    session_price: { type: 'BIGINT', notNull: true }, //storing in cents 
  });

}

