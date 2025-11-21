// src/routes/weightMeasurement.routes.js

const express = require('express');
const router = express.Router();

const weightController = require('../controllers/weightmeasurement.controller'); // même nom que ton fichier
const authMiddleware = require('../middlewares/auth.middleware');

// Ajouter une pesée
router.post('/', authMiddleware, weightController.addWeight);

// Récupérer toutes MES pesées
router.get('/me', authMiddleware, weightController.getMyWeights);

router.get('/me/stats', authMiddleware, weightController.getMyStats); 

// Récupérer UNE pesée
router.get('/:id', authMiddleware, weightController.getOneWeight);

// Supprimer UNE pesée
router.delete('/:id', authMiddleware, weightController.deleteWeight);

module.exports = router;
