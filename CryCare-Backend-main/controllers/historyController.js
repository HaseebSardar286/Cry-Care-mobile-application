const History = require("../models/historyModel");

// Create a new history entry
const createHistory = async (req, res) => {
  try {
    const { id, filename, predictions, duration, recordingUri } = req.body;

    // Validate required fields
    if (!id || !filename || !predictions || duration === undefined) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: id, filename, predictions, duration"
      });
    }

    // Create new history entry
    const historyEntry = new History({
      id,
      filename,
      predictions,
      duration,
      recordingUri,
      timestamp: new Date()
    });

    await historyEntry.save();

    res.status(201).json({
      success: true,
      message: "History entry created successfully",
      data: historyEntry
    });

  } catch (error) {
    console.error("Error creating history:", error);
    res.status(500).json({
      success: false,
      message: "Error creating history entry",
      error: error.message
    });
  }
};

// Get all history entries
const getHistory = async (req, res) => {
  try {
    const historyEntries = await History.find()
      .sort({ timestamp: -1 }) // Sort by newest first
      .limit(100); // Limit to last 100 entries

    res.status(200).json({
      success: true,
      count: historyEntries.length,
      data: historyEntries
    });

  } catch (error) {
    console.error("Error fetching history:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching history",
      error: error.message
    });
  }
};

// Get a specific history entry by ID
const getHistoryById = async (req, res) => {
  try {
    const { id } = req.params;

    const historyEntry = await History.findOne({ id });

    if (!historyEntry) {
      return res.status(404).json({
        success: false,
        message: "History entry not found"
      });
    }

    res.status(200).json({
      success: true,
      data: historyEntry
    });

  } catch (error) {
    console.error("Error fetching history entry:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching history entry",
      error: error.message
    });
  }
};

// Delete a specific history entry by ID
const deleteHistory = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedEntry = await History.findOneAndDelete({ id });

    if (!deletedEntry) {
      return res.status(404).json({
        success: false,
        message: "History entry not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "History entry deleted successfully",
      data: deletedEntry
    });

  } catch (error) {
    console.error("Error deleting history entry:", error);
    res.status(500).json({
      success: false,
      message: "Error deleting history entry",
      error: error.message
    });
  }
};

// Delete all history entries
const deleteAllHistory = async (req, res) => {
  try {
    const result = await History.deleteMany({});

    res.status(200).json({
      success: true,
      message: `Deleted ${result.deletedCount} history entries`,
      deletedCount: result.deletedCount
    });

  } catch (error) {
    console.error("Error deleting all history:", error);
    res.status(500).json({
      success: false,
      message: "Error deleting all history",
      error: error.message
    });
  }
};

module.exports = {
  createHistory,
  getHistory,
  getHistoryById,
  deleteHistory,
  deleteAllHistory
};

