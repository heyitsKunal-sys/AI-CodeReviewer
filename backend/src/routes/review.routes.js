const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const reviewController = require("../controller/review.controller");
router.get("/", authMiddleware, reviewController.getReviews);
router.delete("/:id", authMiddleware, reviewController.deleteReview);
router.post(
  "/save",
  authMiddleware,
  reviewController.saveReview
);

module.exports = router;