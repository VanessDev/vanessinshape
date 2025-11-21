const db = require("../models");
const Weightmeasurement = db.Weightmeasurement;
const User = db.User;

module.exports = {
  // Ajouter une pesée
  async addWeight(req, res) {
    try {
      const userId = req.userId; // vient du middleware d'auth
      const { poids, measuredAt } = req.body || {};

      if (poids === undefined || measuredAt === undefined) {
        return res
          .status(400)
          .json({ error: "poids et measuredAt sont requis" });
      }

      const weight = await Weightmeasurement.create({
        userId,
        poids,
        measuredAt,
      });

      res.status(201).json(weight);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Erreur lors de l'ajout de la pesée" });
    }
  },

  // Récupérer toutes MES pesées
  async getMyWeights(req, res) {
    try {
      const userId = req.userId;

      const weights = await Weightmeasurement.findAll({
        where: { userId },
        order: [["measuredAt", "ASC"]],
      });

      res.json(weights);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Erreur récupération des pesées" });
    }
  },

  // Récupérer UNE pesée (sécurisé)
  async getOneWeight(req, res) {
    try {
      const userId = req.userId;
      const { id } = req.params;

      const weight = await Weightmeasurement.findByPk(id);

      if (!weight) {
        return res.status(404).json({ error: "Pesée introuvable" });
      }

      if (weight.userId !== userId) {
        return res.status(403).json({ error: "Accès interdit" });
      }

      res.json(weight);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Erreur récupération de la pesée" });
    }
  },

  // Supprimer une pesée (sécurisé)
  async deleteWeight(req, res) {
    try {
      const userId = req.userId;
      const { id } = req.params;

      const weight = await Weightmeasurement.findByPk(id);

      if (!weight) {
        return res.status(404).json({ error: "Pesée introuvable" });
      }

      if (weight.userId !== userId) {
        return res.status(403).json({ error: "Accès interdit" });
      }

      await weight.destroy();

      res.json({ message: "Pesée supprimée avec succès" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Erreur suppression de la pesée" });
    }
  },

  async getMyStats(req, res) {
    try {
      const userId = req.userId;

      // 1. Récupérer l'user + toutes ses pesées
      const user = await User.findByPk(userId);
      if (!user) {
        return res.status(404).json({ error: "Utilisateur introuvable" });
      }

      const weights = await Weightmeasurement.findAll({
        where: { userId },
        order: [["measuredAt", "ASC"]],
      });

      if (weights.length === 0) {
        return res.status(200).json({
          hasData: false,
          message: "Aucune pesée enregistrée pour le moment",
        });
      }

      const first = weights[0];
      const last = weights[weights.length - 1];

      // 2. Infos de base
      const dateDebut = first.measuredAt;
      const nbMesures = weights.length;
      const poidsInitial = first.poids;
      const poidsActuel = last.poids;
      const variationTotale = poidsActuel - poidsInitial; // + = pris, - = perdu

      // 3. IMC et catégorie
      let imc = null;
      let categorieImc = null;

      if (user.taille && poidsActuel) {
        const tailleEnM = user.taille / 100; // si stocké en cm
        imc = +(poidsActuel / (tailleEnM * tailleEnM)).toFixed(1);

        if (imc < 18.5) categorieImc = "sous-poids";
        else if (imc < 25) categorieImc = "normal";
        else if (imc < 30) categorieImc = "surpoids";
        else categorieImc = "obésité";
      }

      // 4. Variation sur les 30 derniers jours
      const now = new Date();
      const trenteJoursAvant = new Date(
        now.getTime() - 30 * 24 * 60 * 60 * 1000
      );

      const recentWeights = weights.filter(
        (w) => w.measuredAt >= trenteJoursAvant
      );

      let variation30Jours = null;
      if (recentWeights.length >= 2) {
        const first30 = recentWeights[0];
        const last30 = recentWeights[recentWeights.length - 1];
        variation30Jours = +(last30.poids - first30.poids).toFixed(1);
      }

      // 5. Estimation pour atteindre le poids objectif
      let estimationJoursObjectif = null;
      if (user.poidsObjectif && weights.length >= 3) {
        const premierJour = new Date(first.measuredAt);
        const dernierJour = new Date(last.measuredAt);
        const nbJours =
          (dernierJour.getTime() - premierJour.getTime()) /
          (1000 * 60 * 60 * 24);

        if (nbJours > 0) {
          const tendanceParJour = (poidsActuel - poidsInitial) / nbJours; // kg/jour
          const diffObjectif = user.poidsObjectif - poidsActuel;

          if (tendanceParJour !== 0) {
            estimationJoursObjectif = Math.round(
              diffObjectif / tendanceParJour
            );
          }
        }
      }

      return res.json({
        hasData: true,
        dateDebut,
        nbMesures,
        poidsInitial,
        poidsActuel,
        variationTotale,
        imc,
        categorieImc,
        variation30Jours,
        poidsObjectif: user.poidsObjectif,
        estimationJoursObjectif,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Erreur lors du calcul des statistiques" });
    }
  },
};
