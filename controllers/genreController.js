const genreService = require("../services/genreService");
const { successResponse } = require("../utils/response");

const getAllGenres = async (req, res, next) => {
  try {
    const genres = await genreService.getAllGenres();
    successResponse(res, 200, "Genres retrieved successfully", genres);
  } catch (error) {
    next(error);
  }
};

const getGenreById = async (req, res, next) => {
  try {
    const genre = await genreService.getGenreById(req.params.id);
    successResponse(res, 200, "Genre retrieved successfully", genre);
  } catch (error) {
    next(error);
  }
};

const createGenre = async (req, res, next) => {
  try {
    const result = await genreService.createGenre(req.body);
    successResponse(res, 201, "Genre created successfully", {
      insertId: result.insertId,
    });
  } catch (error) {
    next(error);
  }
};

const updateGenre = async (req, res, next) => {
  try {
    await genreService.updateGenre(req.params.id, req.body);
    successResponse(res, 200, "Genre updated successfully");
  } catch (error) {
    next(error);
  }
};

const deleteGenre = async (req, res, next) => {
  try {
    await genreService.deleteGenre(req.params.id);
    successResponse(res, 200, "Genre deleted successfully");
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllGenres,
  getGenreById,
  createGenre,
  updateGenre,
  deleteGenre,
};
