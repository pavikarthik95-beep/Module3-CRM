const express = require("express");
const router = express.Router();
const { createCase, updateCase } = require("../controllers/caseController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, createCase);
router.patch("/:id", authMiddleware, updateCase);

module.exports = router;