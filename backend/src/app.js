const express = require("express");
const cors = require("cors");

const app = express();
const aiRoutes = require("./routes/ai.routes");

app.use(cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
    credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", function (req, res) {
    res.send("olaa");
});

app.use("/ai", aiRoutes);

module.exports = app;