"use strict";
const { Model } = require("sequelize");
const weightmeasurement = require("./weightmeasurement");

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      if (models.Weightmeasurement) {
        this.hasMany(Weightmeasurement, {
          foreignKey: userId,
          as: "weightmeasurement",
        });
      }
    }
  }
  User.init(
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true, // vérifie que c'est un email valide
        },
      },

      password: {
        type: DataTypes.STRING,
        allowNull: false, // stocke le hash du mdp
      },

      role: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: "user", // ou 'user' si tu préfères
      },
      age: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      taille: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      poidsObjectif: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },

      sexe: {
        type: DataTypes.STRING,
       allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "User",

      tableName: "users",

      // ⚠️ ON NE MET PLUS:
      // underscored
      // createdAt: 'created_at'
      // updatedAt: 'updated_at'
      // ==> du coup Sequelize utilise createdAt / updatedAt (camelCase)
      timestamps: true,
    }
  );

  return User;
};
