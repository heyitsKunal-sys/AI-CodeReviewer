const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();
const aiRoutes = require("./routes/ai.routes");
const authRoutes = require("./routes/auth.routes");
const reviewRoutes = require("./routes/review.routes");

app.use(cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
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