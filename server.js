const express = require("express");
require("dotenv").config();
const chatRoutes = require("./routes/chatRoutes");
const connectDB = require("./config/db");
const cors = require("cors");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to the Student Doubt Solver API");
});

app.use("/api/chat", chatRoutes);
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    //console.log("Server started at +PORT");
    console.log(`Server started at ${PORT}`);

});