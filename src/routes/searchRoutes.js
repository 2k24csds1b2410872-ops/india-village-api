const express = require("express");
const {
  searchVillages,
  autocompleteVillages,
  filterVillages
} = require("../controllers/searchController");

const router = express.Router();

/**
 * @swagger
 * /v1/search:
 *   get:
 *     summary: Search villages
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - in: query
 *         name: q
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Search results
 */
router.get("/search", searchVillages);

/**
 * @swagger
 * /v1/autocomplete:
 *   get:
 *     summary: Autocomplete village names
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - in: query
 *         name: q
 *         required: true
 *         schema:
 *           type: string
 *       - in: query
 *         name: hierarchyLevel
 *         required: true
 *         schema:
 *           type: string
 *           example: village
 *     responses:
 *       200:
 *         description: Autocomplete suggestions
 */
router.get("/autocomplete", autocompleteVillages);
router.get("/filter", filterVillages);
module.exports = router;