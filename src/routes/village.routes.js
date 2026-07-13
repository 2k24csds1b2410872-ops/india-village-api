const express = require("express");
const router = express.Router();

const {
  getVillageDetails
} = require("../controllers/village.controller");

router.get("/:id", getVillageDetails);

module.exports = router;