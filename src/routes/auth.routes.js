// src/routes/auth.routes.js
const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth.controller");
const validate = require("../middlewares/validate");
const { registerRules, loginRules } = require("../middlewares/validation/auth.validators");

// POST /monapi/auth/register
router.post(
  "/register",
  registerRules,     // tableau de règles express-validator
  validate,          // middleware qui vérifie les erreurs
  authController.register
);

// POST /monapi/auth/login
router.post(
  "/login",
  loginRules,
  validate,
  authController.login
);

module.exports = router;
