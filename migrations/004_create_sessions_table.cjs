exports.up = (pgm) => {
  pgm.createTable('sessions', {
    id : { type: 'SERIAL', primaryKey: true },
    session_type: { type: 'VARCHAR(20)', notNull: true },
    session_price: { type: 'BIGINT', notNull: true }, //storing in cents 
  });

}

