
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const applicationRoutes = require("./routes/applicationRoutes");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/applications", applicationRoutes);

app.get("/", (req, res) => {
    res.send("CareerTrack Backend is running!");
});

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "CareerTrack API is working"
    });
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});
