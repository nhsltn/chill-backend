const episodeModel = require("../models/episodeModel");

const getAllEpisodes = async () => {
  const episodes = await episodeModel.findAll();
  return episodes;
};

const getEpisodeById = async (id) => {
  const episode = await episodeModel.findById(id);
  if (!episode) throw { status: 404, message: "Episode not found" };
  return episode;
};

const getEpisodesByContentId = async (contentId) => {
  const episodes = await episodeModel.findByContentId(contentId);
  return episodes;
};

const createEpisode = async (data) => {
  const result = await episodeModel.create(data);
  return result;
};

const updateEpisode = async (id, data) => {
  await getEpisodeById(id);
  const result = await episodeModel.update(id, data);
  return result;
};

const deleteEpisode = async (id) => {
  await getEpisodeById(id);
  const result = await episodeModel.remove(id);
  return result;
};

module.exports = {
  getAllEpisodes,
  getEpisodeById,
  getEpisodesByContentId,
  createEpisode,
  updateEpisode,
  deleteEpisode,
};
