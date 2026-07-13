/**
 * @swagger
 * /v1/user/profile:
 *   get:
 *     summary: Get user profile
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile
 */
const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const userController = require("../controllers/user.controller");

router.get("/profile", authMiddleware, userController.profile);
router.get(
  "/stats",
  authMiddleware,
  userController.userStats
);
router.get(
  "/search-history",
  authMiddleware,
  userController.searchHistory
);
module.exports = router;