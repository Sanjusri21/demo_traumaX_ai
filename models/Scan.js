const mongoose = require("mongoose");

const ScanSchema = new mongoose.Schema({
    oxygenLevel: Number,
    perfusion: Number,
    fractureRisk: String,
    bleedingRisk: String,
    recommendedAction: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Scan", ScanSchema);
