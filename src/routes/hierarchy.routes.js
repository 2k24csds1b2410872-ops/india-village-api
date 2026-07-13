const express = require("express");
const router = express.Router();

const {
  getDistrictsByState,
  getSubDistrictsByDistrict,
  getVillagesBySubDistrict
} = require("../controllers/hierarchy.controller");

router.get("/state/:stateId/districts", getDistrictsByState);

router.get("/district/:districtId/subdistricts", getSubDistrictsByDistrict);

router.get("/subdistrict/:subDistrictId/villages", getVillagesBySubDistrict);

module.exports = router;