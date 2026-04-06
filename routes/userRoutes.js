const express = require("express");
const router = express.Router();

const { createUser, getUsers } = require("../controllers/userController");
const { checkRole } = require("../middleware");
const { verifyToken } = require("../auth");

// 🔐 Secure routes
router.post("/", verifyToken, checkRole(["admin"]), createUser);
router.get("/", verifyToken, checkRole(["admin"]), getUsers);

module.exports = router;