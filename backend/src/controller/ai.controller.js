const aiService = require("../services/ai.service");

module.exports.getResponse = async (req, res) => {
    
    const prompt = req.body.prompt;

    if (!prompt) {
        return res.status(400).json({
            success: false,
            message: "Prompt is required",
        });
    }

    try {
        const response = await aiService(prompt);

        res.json({
            success: true,
            response,
        });
    } catch (err) {
        console.error(err);

        res.status(500).json({
            success: false,
            message: "Something went wrong",
        });
    }
};

