const User = require("../models/user.model");
const Review = require("../models/review.model");

module.exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists",
            });
        }

        const user = await User.create({
            name,
            email,
            password,
        });

        const token = user.generateToken();

        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        res.status(201).json({
            message: "Registration successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        });
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};

module.exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        const isMatch = await user.comparePassword(password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        const token = user.generateToken();

        res.cookie("token", token, {
            httpOnly: true,
            secure:true,
            sameSite:"None",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        res.status(200).json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        });
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};
module.exports.getProfile = async (req, res) => {
    try {
        const user = req.user;

        res.status(200).json({
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};
module.exports.updateProfile = async (req, res) => {

    try {

        const { name, email } = req.body;

        const user = await User.findByIdAndUpdate(
            req.user._id,
            {
                name,
                email
            },
            {
                new: true
            }
        );

        res.status(200).json({
            message: "Profile updated",
            user
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};
module.exports.deleteAccount = async (req, res) => {
    try {
        const userId = req.user._id;

        // Delete all reviews of this user
        await Review.deleteMany({
            user: userId,
        });

        // Delete user
        await User.findByIdAndDelete(userId);

        // Remove cookie
        res.clearCookie("token");

        res.status(200).json({
            success: true,
            message: "Account deleted successfully",
        });

    } catch (err) {
        console.log(err);

        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }
};
module.exports.logout = (req, res) => {
    res.clearCookie("token");

    res.status(200).json({
        message: "Logout successful",
    });
};
module.exports.getCurrentUser = async (req, res) => {
    try {
        res.status(200).json(req.user);
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};