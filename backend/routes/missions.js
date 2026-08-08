const express = require("express");
const auth = require("../middleware/auth");
const { dashboard, currentMission, getMissionByDay, setStep, complete } = require("../controllers/missionController");

const router = express.Router();
router.use(auth);
router.get("/dashboard", dashboard);
router.get("/missions/current", currentMission);
router.get("/missions/:day", getMissionByDay);
router.post("/missions/:day/step", setStep);
router.post("/missions/:day/complete", complete);
module.exports = router;
