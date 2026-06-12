const express = require("express");
const router = express.Router();
const Scan = require("../models/Scan");

// AI Logic Simulation
function analyzeData(oxygen, perfusion) {

    let fractureRisk = "LOW";
    let bleedingRisk = "LOW";
    let recommendedAction = "Normal condition.";

    if (oxygen < 90) {
        bleedingRisk = "SUSPECTED";
        recommendedAction = "Apply pressure bandage immediately.";
    }

    if (perfusion < 50) {
        fractureRisk = "HIGH";
        recommendedAction = "Immobilize limb & refer to hospital.";
    }

    if (oxygen < 85 && perfusion < 40) {
        fractureRisk = "HIGH";
        bleedingRisk = "CRITICAL";
        recommendedAction = "Emergency transfer required!";
    }

    return { fractureRisk, bleedingRisk, recommendedAction };
}

// POST Scan
router.post("/", async (req, res) => {

    const { oxygenLevel, perfusion } = req.body;

    const result = analyzeData(oxygenLevel, perfusion);

    const newScan = new Scan({
        oxygenLevel,
        perfusion,
        ...result
    });

    await newScan.save();

    res.json(newScan);
});

module.exports = router;
