const express = require('express');
const router = express.Router();
const aiController = require('../controller/ai.controller');
const authMiddleware = require("../middleware/auth.middleware");
router.post('/get-response', authMiddleware ,aiController.getResponse);

module.exports = router;