const genreModel = require("../models/genreModel");

const getAllGenres = async () => {
  const genres = await genreModel.findAll();
  return genres;
};

const getGenreById = async (id) => {
  const genre = await genreModel.findById(id);
  if (!genre) throw { status: 404, message: "Genre not found" };
  return genre;
};

const createGenre = async (data) => {
  const result = await genreModel.create(data);
  return result;
};

const updateGenre = async (id, data) => {
  await getGenreById(id);
  const result = await genreModel.update(id, data);
  return result;
};

const deleteGenre = async (id) => {
  await getGenreById(id);
  const result = await genreModel.remove(id);
  return result;
};

module.exports = {
  getAllGenres,
  getGenreById,
  createGenre,
  updateGenre,
  deleteGenre,
};
