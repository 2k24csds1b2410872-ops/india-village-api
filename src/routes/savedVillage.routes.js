const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const savedVillageController = require("../controllers/savedVillage.controller");

router.post(
  "/",
  authMiddleware,
  savedVillageController.saveVillage
);

router.get(
  "/",
  authMiddleware,
  savedVillageController.getSavedVillages
);

router.delete(
  "/:id",
  authMiddleware,
  savedVillageController.deleteSavedVillage
);

module.exports = router;