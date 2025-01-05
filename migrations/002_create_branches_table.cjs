exports.up = (pgm) => {
    pgm.createTable('branches', {
        id: { type: 'SERIAL', primaryKey: true },
        branch_name: { type: 'VARCHAR(20)', notNull: true },
    });
}
exports.down = (pgm) => {
  pgm.dropTable('branches');
};
