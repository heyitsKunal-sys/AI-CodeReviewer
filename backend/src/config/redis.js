const Redis = require("ioredis");

const redis = process.env.REDIS_URL
  ? new Redis(process.env.REDIS_URL, {
      maxRetriesPerRequest: 1,
      enableReadyCheck: true,
      lazyConnect: true,
    })
  : null;

let redisReady = false;

if (redis) {
  redis.on("error", (error) => {
    redisReady = false;
    console.error("Redis unavailable:", error.message);
  });

  redis.on("ready", () => {
    redisReady = true;
  });

  redis.connect().catch(() => {
    redisReady = false;
  });
}

const cache = {
  isEnabled: () => Boolean(redis && redisReady),

  get: async (key) => {
    if (!redisReady) return null;

    try {
      return await redis.get(key);
    } catch {
      return null;
    }
  },

  set: async (key, value, ttlSeconds = 300) => {
    if (!redisReady) return;

    try {
      await redis.set(key, value, "EX", ttlSeconds);
    } catch {
      // Redis is an optional speed layer; MongoDB remains the source of truth.
    }
  },

  del: async (...keys) => {
    if (!redisReady || keys.length === 0) return;

    try {
      await redis.del(...keys);
    } catch {
      // Redis is an optional speed layer.
    }
  },
};

module.exports = cache;
