const express = require("express");
const { getStates, getDistrictsByState } = require("../controllers/stateController");

const router = express.Router();

/**
 * @swagger
 * /v1/states:
 *   get:
 *     summary: Get all states
 *     security:
 *       - ApiKeyAuth: []
 *     responses:
 *       200:
 *         description: List of states
 */
router.get("/", getStates);

/**
 * @swagger
 * /v1/states/{id}/districts:
 *   get:
 *     summary: Get districts by state ID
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
 *         description: List of districts
 */
router.get("/:id/districts", getDistrictsByState);

module.exports = router;