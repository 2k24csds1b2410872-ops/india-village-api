const express = require("express");
const { getVillagesBySubdistrict } = require("../controllers/subdistrictController");

const router = express.Router();

/**
 * @swagger
 * /v1/subdistricts/{id}/villages:
 *   get:
 *     summary: Get villages by subdistrict ID
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of villages
 */
router.get("/:id/villages", getVillagesBySubdistrict);

module.exports = router;