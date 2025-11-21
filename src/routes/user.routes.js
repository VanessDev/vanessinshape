// src/routes/user.routes.js
const express = require("express");
const router = express.Router();

const userController = require("../controllers/user.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate");
const { updateProfileRules } = require("../middlewares/validation/user.validators");

// récupérer mon profil
router.get("/me", authMiddleware, userController.getMyProfile);

// update mon profil
router.put(
  "/me",
  authMiddleware,
  updateProfileRules,
  validate,
  userController.updateMyProfile
);

module.exports = router;
