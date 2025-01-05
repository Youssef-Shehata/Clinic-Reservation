exports.up = (pgm) => {
    pgm.createTable('branches', {
        branch_id: { type: 'SERIAL', primaryKey: true },
        branch_name: { type: 'VARCHAR(20)', notNull: true },
    });
}
