const express = require("express");
const router = express.Router();
const episodeController = require("../controllers/episodeController");

router.get("/", episodeController.getAllEpisodes);
router.get("/content/:contentId", episodeController.getEpisodesByContentId);
router.get("/:id", episodeController.getEpisodeById);
router.post("/", episodeController.createEpisode);
router.patch("/:id", episodeController.updateEpisode);
router.delete("/:id", episodeController.deleteEpisode);

module.exports = router;
