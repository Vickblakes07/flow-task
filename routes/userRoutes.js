const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { getProfile, editProfile, getUsers, getUser } = require("../controllers/userController");

// Protected routes
router.get("/profile", authMiddleware, getProfile);
router.put("/profile", authMiddleware, editProfile);
router.get("/", authMiddleware, getUsers);
router.get("/:id", authMiddleware, getUser);

module.exports = router;