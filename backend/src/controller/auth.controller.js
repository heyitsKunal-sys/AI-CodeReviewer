const User = require("../models/user.model");
const Review = require("../models/review.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cache = require("../config/redis");

const normalizeEmail = (email) => email.trim().toLowerCase();
const loginCacheKey = (email) => `auth:login:${normalizeEmail(email)}`;
const profileCacheKey = (id) => `auth:profile:${id}`;
const generateToken = (user) => jwt.sign(
    { id: user.id || user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
);

module.exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const normalizedEmail = normalizeEmail(email);

        const existingUser = await User.findOne({ email: normalizedEmail });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists",
            });
        }

        const user = await User.create({
            name,
            email: normalizedEmail,
            password,
        });

        const token = generateToken(user);
        await cache.del(loginCacheKey(normalizedEmail));
        await cache.set(
            profileCacheKey(user._id.toString()),
            JSON.stringify({
                id: user._id.toString(),
                _id: user._id.toString(),
                name: user.name,
                email: user.email,
            }),
            600
        );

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
        const normalizedEmail = normalizeEmail(email);
        let cachedUser = null;

        const cachedJson = await cache.get(loginCacheKey(normalizedEmail));
        if (cachedJson) {
            try {
                cachedUser = JSON.parse(cachedJson);
            } catch {
                await cache.del(loginCacheKey(normalizedEmail));
            }
        }

        const user = cachedUser || await User.findOne({ email: normalizedEmail });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        if (!cachedUser) {
            await cache.set(
                loginCacheKey(normalizedEmail),
                JSON.stringify({
                    id: user._id.toString(),
                    name: user.name,
                    email: user.email,
                    passwordHash: user.password,
                }),
                600
            );
        }

        const passwordHash = cachedUser?.passwordHash || user.password;
        const isMatch = await bcrypt.compare(password, passwordHash);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        const token = generateToken(user);

        res.cookie("token", token, {
            httpOnly: true,
            secure:true,
            sameSite:"None",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        res.status(200).json({
            message: "Login successful",
            user: {
                id: user.id || user._id,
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
        const normalizedEmail = normalizeEmail(email);
        const previousEmail = req.user.email;

        const user = await User.findByIdAndUpdate(
            req.user._id,
            {
                name,
                email: normalizedEmail
            },
            {
                new: true
            }
        );

        await cache.del(
            profileCacheKey(req.user._id.toString()),
            loginCacheKey(previousEmail),
            loginCacheKey(normalizedEmail)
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
        await cache.del(
            profileCacheKey(userId.toString()),
            loginCacheKey(req.user.email)
        );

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