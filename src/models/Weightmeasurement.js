'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class WeightMeasurement extends Model {
  
    static associate(models) {
      this.belongsTo(models.User, {
        foreignKey:"userId",
        as: "User",
      });
    }
  }
  WeightMeasurement.init({
    userId: DataTypes.INTEGER,
    poids: DataTypes.FLOAT,
    measuredAt: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'WeightMeasurement',
  });
  return WeightMeasurement;
};