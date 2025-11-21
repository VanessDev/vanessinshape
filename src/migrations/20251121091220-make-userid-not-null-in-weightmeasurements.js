'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
   
    await queryInterface.sequelize.query(`
      DELETE FROM weightmeasurements WHERE userId IS NULL;
    `);

    
    await queryInterface.changeColumn('weightmeasurements', 'userId', {
      type: Sequelize.INTEGER,
      allowNull: false,
    });

    // 2) Ajouter la FK (si elle n'existe pas déjà)
    // Le try/catch évite que ça casse si la contrainte est déjà présente.
    try {
      await queryInterface.addConstraint('weightmeasurements', {
        fields: ['userId'],
        type: 'foreign key',
        name: 'fk_weightmeasurements_userId',
        references: {
          table: 'users',   // ⚠️ adapte si ta table users s'appelle autrement (ex: 'users')
          field: 'id',
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      });
    } catch (err) {
      console.log('Contrainte FK déjà existante ou erreur ignorée:', err.message);
    }
  },

  async down(queryInterface, Sequelize) {
    // 1) Retirer la FK
    await queryInterface.removeConstraint(
      'weightmeasurements',
      'fk_weightmeasurements_userId'
    );

    // 2) Remettre userId nullable
    await queryInterface.changeColumn('weightmeasurements', 'userId', {
      type: Sequelize.INTEGER,
      allowNull: true,
    });
  }
};
