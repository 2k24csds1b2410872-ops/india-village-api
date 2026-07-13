const express = require("express");
const { getSubdistrictsByDistrict } = require("../controllers/districtController");

const router = express.Router();

/**
 * @swagger
 * /v1/districts/{id}/subdistricts:
 *   get:
 *     summary: Get subdistricts by district ID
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
 *         description: List of subdistricts
 */
router.get("/:id/subdistricts", getSubdistrictsByDistrict);

module.exports = router;