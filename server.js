const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const scanRoutes = require("./routes/scanRoutes");

const app = express();

app.use(cors());
app.use(bodyParser.json());

mongoose.connect("mongodb://127.0.0.1:27017/traumaxAI")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use("/api/scans", scanRoutes);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
