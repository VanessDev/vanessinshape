const express = require("express");
const router = express.Router();
const authRoutes = require("./auth.routes");

const authMiddleware = require("../middlewares/auth.middleware");

//routes publiques

router.use("/auth", authRoutes);

//routes protegées

module.exports = router;
