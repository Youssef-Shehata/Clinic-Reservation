exports.up = (pgm) => {

  pgm.createTable('workinghours', {
      id: { type: 'SERIAL', notNull: true ,unique:true},
    branch_id: { type: 'INTEGER', notNull: true },
    doctor_id: { type: 'INTEGER', notNull: true },
    start_time: { type: 'TIME', notNull: true },
    end_time:  { type: 'TIME', notNull: true },
    day      : { type: 'SMALLINT', notNull: true },

  });

  pgm.addConstraint('workinghours', 'fk_workinghours_branch', {
    foreignKeys: {
      columns: 'branch_id',
      references: 'Branches(id)',
      onDelete: 'CASCADE',
    },
  });


  pgm.addConstraint('workinghours', 'pk_workinghours_composite', {
    primaryKey: ['id', 'doctor_id', 'branch_id', 'day'],
  });

};

exports.down = (pgm) => {
  pgm.dropTable('workinghours');

};




