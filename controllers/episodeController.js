const episodeService = require("../services/episodeService");
const { successResponse } = require("../utils/response");

const getAllEpisodes = async (req, res, next) => {
  try {
    const episodes = await episodeService.getAllEpisodes();
    successResponse(res, 200, "Episodes retrieved successfully", episodes);
  } catch (error) {
    next(error);
  }
};

const getEpisodeById = async (req, res, next) => {
  try {
    const episode = await episodeService.getEpisodeById(req.params.id);
    successResponse(res, 200, "Episode retrieved successfully", episode);
  } catch (error) {
    next(error);
  }
};

const getEpisodesByContentId = async (req, res, next) => {
  try {
    const episodes = await episodeService.getEpisodesByContentId(
      req.params.contentId,
    );
    successResponse(res, 200, "Episodes retrieved successfully", episodes);
  } catch (error) {
    next(error);
  }
};

const createEpisode = async (req, res, next) => {
  try {
    const result = await episodeService.createEpisode(req.body);
    successResponse(res, 201, "Episode created successfully", {
      insertId: result.insertId,
    });
  } catch (error) {
    next(error);
  }
};

const updateEpisode = async (req, res, next) => {
  try {
    await episodeService.updateEpisode(req.params.id, req.body);
    successResponse(res, 200, "Episode updated successfully");
  } catch (error) {
    next(error);
  }
};

const deleteEpisode = async (req, res, next) => {
  try {
    await episodeService.deleteEpisode(req.params.id);
    successResponse(res, 200, "Episode deleted successfully");
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllEpisodes,
  getEpisodeById,
  getEpisodesByContentId,
  createEpisode,
  updateEpisode,
  deleteEpisode,
};
