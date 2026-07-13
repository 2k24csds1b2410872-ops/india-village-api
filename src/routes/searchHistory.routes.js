const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const searchHistoryController = require("../controllers/searchHistory.controller");

router.post(
  "/",
  authMiddleware,
  searchHistoryController.saveSearch
);

router.get(
  "/",
  authMiddleware,
  searchHistoryController.getSearchHistory
);

module.exports = router;