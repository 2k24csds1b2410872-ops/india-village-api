/**
 * @swagger
 * /v1/dashboard:
 *   get:
 *     summary: Get dashboard summary
 *     tags: [Dashboard]
 *     responses:
 *       200:
 *         description: Dashboard statistics
 */
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const dashboardController = require("../controllers/dashboard.controller");

router.get(
  "/",
  authMiddleware,
  dashboardController.getDashboard
);

router.get(
  "/recent-searches",
  authMiddleware,
  dashboardController.getRecentSearches
);
router.get(
  "/top-searches",
  authMiddleware,
  dashboardController.getTopSearches
);

router.get(
  "/api-logs/summary",
  authMiddleware,
  dashboardController.getApiLogsSummary
);

router.get(
  "/api-logs/recent",
  authMiddleware,
  dashboardController.getRecentApiLogs
);

router.get(
  "/api-logs/top-endpoints",
  authMiddleware,
  dashboardController.getTopEndpoints
);

router.get(
  "/api-logs/stats",
  authMiddleware,
  dashboardController.getApiStats
);
router.get(
  "/search-analytics",
  authMiddleware,
  dashboardController.getSearchAnalytics
);
module.exports = router;