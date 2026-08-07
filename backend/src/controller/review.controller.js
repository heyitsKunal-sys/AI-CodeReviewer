const Review = require("../models/review.model");

module.exports.saveReview = async (req, res) => {
    try {
        const { title, language, originalCode, aiReview } = req.body;

        const review = await Review.create({
            user: req.user._id,
            title,
            language,
            originalCode,
            aiReview,
        });

        res.status(201).json(review);
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};
module.exports.getReviews = async (req, res) => {
    try {
        const reviews = await Review.find({ user: req.user._id })
            .sort({ createdAt: -1 });

        res.status(200).json(reviews);
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};
module.exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!review) {
      return res.status(404).json({
        message: "Review not found",
      });
    }

    res.json({
      success: true,
      message: "Review deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};