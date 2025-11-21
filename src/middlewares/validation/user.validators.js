const { body } = require("express-validator");

const updateProfileRules = [
  body("age")
    .optional()
    .isInt({ min: 0, max: 120 })
    .withMessage("Age invalide"),

  body("taille")
    .optional()
    .isInt({ min: 50, max: 250 })
    .withMessage("Taille invalide (en cm)"),

  body("sexe")
    .optional()
    .isIn(["homme", "femme"])
    .withMessage("Sexe doit être 'homme' ou 'femme'"),

  body("poidsObjectif")
    .optional()
    .isFloat({ min: 20, max: 300 })
    .withMessage("Poids objectif invalide"),

  body("name")
    .optional()
    .isLength({ min: 2, max: 50 })
    .withMessage("Nom invalide"),
];

module.exports = { updateProfileRules };
