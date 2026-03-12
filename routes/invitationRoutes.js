const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { acceptInvitation } = require("../controllers/invitationController");

// Accept invitation
router.post("/:id/accept", authMiddleware, acceptInvitation);

module.exports = router;