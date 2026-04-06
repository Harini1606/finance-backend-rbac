const express = require("express");
const router = express.Router();

const { getSummary } = require("../controllers/summaryController");
const { verifyToken } = require("../auth");
const { checkRole } = require("../middleware");

// Protected summary route
router.get("/", verifyToken, checkRole(["viewer", "analyst", "admin"]), getSummary);

module.exports = router;