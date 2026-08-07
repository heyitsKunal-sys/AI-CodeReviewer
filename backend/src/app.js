const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();
const aiRoutes = require("./routes/ai.routes");
const authRoutes = require("./routes/auth.routes");
const reviewRoutes = require("./routes/review.routes");

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


app.get("/", function (req, res) {
    res.send("olaa");
});

app.use("/auth", authRoutes);
app.use("/ai", aiRoutes);
app.use("/api/reviews", reviewRoutes);

module.exports = app;