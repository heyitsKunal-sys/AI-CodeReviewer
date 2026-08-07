const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth.middleware");
const authController = require("../controller/auth.controller");
router.post("/register", authController.register);
router.post("/login", authController.login);
router.get("/profile", authMiddleware, authController.getProfile);

router.put("/profile", authMiddleware, authController.updateProfile);
router.post("/logout", authController.logout);
router.get("/me", authMiddleware, authController.getCurrentUser);
router.put('/profile', authMiddleware, authController.updateProfile);
router.delete('/delete', authMiddleware,authController.deleteAccount);

module.exports = router;