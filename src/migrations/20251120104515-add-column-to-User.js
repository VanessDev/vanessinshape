"use strict";

const user = require("../models/user");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("users", "age", {
      type: Sequelize.INTEGER,
      allowNully: false,
    });
    await queryInterface.addColumn("users", "taille", {
      type: Sequelize.FLOAT,
    });
    await queryInterface.addColumn("users", "sexe", {
      type: Sequelize.STRING,
      allowNull: false,
    });
    await queryInterface.addColumn("users", "poidsObjectif", {
      type: Sequelize.FLOAT,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("users", "age");
    await queryInterface.removeColumn("users", "taille");
    await queryInterface.removeColumn("users", "sexe");
    await queryInterface.removeColumn("users", "poidsObjectif");
  },
};
