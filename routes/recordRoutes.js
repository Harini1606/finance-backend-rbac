const express = require("express");
const router = express.Router();
const { createRecord, getRecords } = require("../controllers/recordController");
const { checkRole } = require("../middleware");

const { verifyToken } = require("../auth");

router.post("/", verifyToken, checkRole(["admin"]), createRecord);
router.get("/", verifyToken, checkRole(["analyst", "admin"]), getRecords);

module.exports = router;