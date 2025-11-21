// src/models/index.js
"use strict";

const Sequelize = require("sequelize");
const path = require("path");

const env = process.env.NODE_ENV || "development";
const config = require(path.join(__dirname, "..", "config", "config.js"))[env];

const db = {};

let sequelize;
if (config.use_env_variable) {
  sequelize = new Sequelize(process.env[config.use_env_variable], config);
} else {
  sequelize = new Sequelize(
    config.database,
    config.username,
    config.password,
    config
  );
}

const User = require("./User")(sequelize, Sequelize.DataTypes);
const Weightmeasurement = require("./Weightmeasurement")(
  sequelize,
  Sequelize.DataTypes
);

db.sequelize = sequelize;
db.Sequelize = Sequelize;

db.User = User;
db.Weightmeasurement = Weightmeasurement;

//Associations
User.hasMany(Weightmeasurement, {
  foreignKey: "userId",
  as: "weights",
  onDelete: "CASCADE",
});

Weightmeasurement.belongsTo(User, {
  foreignKey: "userId",
  as: "user",
});

module.exports = db;
