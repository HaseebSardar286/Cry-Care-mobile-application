const express = require("express");
const {
  createHistory,
  getHistory,
  getHistoryById,
  deleteHistory,
  deleteAllHistory
} = require("../controllers/historyController");

const router = express.Router();

// POST /api/history - Create a new history entry
router.post("/history", createHistory);

// GET /api/history - Get all history entries
router.get("/history", getHistory);

// GET /api/history/:id - Get a specific history entry by ID
router.get("/history/:id", getHistoryById);

// DELETE /api/history/:id - Delete a specific history entry by ID
router.delete("/history/:id", deleteHistory);

// DELETE /api/history - Delete all history entries
router.delete("/history", deleteAllHistory);

module.exports = router;

