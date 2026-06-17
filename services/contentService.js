const contentModel = require("../models/contentModel");

const getAllContent = async () => {
  const contents = await contentModel.findAll();
  return contents;
};

const getContentById = async (id) => {
  const content = await contentModel.findById(id);
  if (!content) throw { status: 404, message: "Content not found" };
  return content;
};

const getContentWithGenres = async (id) => {
  const content = await contentModel.findByIdWithGenres(id);
  if (!content) throw { status: 404, message: "Content not found" };
  return content;
};

const createContent = async (data) => {
  const result = await contentModel.create(data);
  return result;
};

const updateContent = async (id, data) => {
  await getContentById(id);
  const result = await contentModel.update(id, data);
  return result;
};

const deleteContent = async (id) => {
  await getContentById(id);
  const result = await contentModel.remove(id);
  return result;
};

module.exports = {
  getAllContent,
  getContentById,
  getContentWithGenres,
  createContent,
  updateContent,
  deleteContent,
};
