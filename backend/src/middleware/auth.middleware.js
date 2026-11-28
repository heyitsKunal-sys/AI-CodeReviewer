const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const cache = require("../config/redis");

const profileCacheKey = (id) => `auth:profile:${id}`;

module.exports = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const cachedJson = await cache.get(profileCacheKey(decoded.id));
    let user = null;

    if (cachedJson) {
        try {
            user = JSON.parse(cachedJson);
        } catch {
            await cache.del(profileCacheKey(decoded.id));
        }
    }

    if (!user) {
        user = await User.findById(decoded.id).select("-password").lean();

        if (user) {
            await cache.set(
                profileCacheKey(decoded.id),
                JSON.stringify({
                    id: user._id.toString(),
                    _id: user._id.toString(),
                    name: user.name,
                    email: user.email,
                }),
                600
            );
        }
    }

    if (!user) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    req.user = user;

    next();
  } catch (err) {
    return res.status(401).json({
      message: "Invalid token",
    });
  }
};