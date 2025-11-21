// src/controllers/user.controller.js

const { User } = require("../models");


module.exports = {
  // GET /monapi/users/me
  async getMyProfile(req, res) {
    try {
      const userId = req.userId; // vient du middleware d'auth (JWT)

      const user = await User.findByPk(userId, {
        attributes: [
          "id",
          "email",
          "name",          // ou pseudo si tu as ce champ
          "age",
          "taille",
          "sexe",
          "poidsObjectif",
          "createdAt",
          "updatedAt"
        ],
      });

      if (!user) {
        return res.status(404).json({ error: "Utilisateur introuvable" });
      }

      res.json(user);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Erreur lors de la récupération du profil" });
    }
  },

  // PUT /monapi/users/me
  async updateMyProfile(req, res) {
    try {
      const userId = req.userId;
      const user = await User.findByPk(userId);

      if (!user) {
        return res.status(404).json({ error: "Utilisateur introuvable" });
      }

      const { name, age, taille, sexe, poidsObjectif } = req.body;

      // on ne met à jour que ce qui est envoyé
      if (name !== undefined) user.name = name;
      if (age !== undefined) user.age = age;
      if (taille !== undefined) user.taille = taille;
      if (sexe !== undefined) user.sexe = sexe;
      if (poidsObjectif !== undefined) user.poidsObjectif = poidsObjectif;

      await user.save();

      res.json(user);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Erreur lors de la mise à jour du profil" });
    }
  },
};
