const contentService = require("../services/contentService");
const { successResponse } = require("../utils/response");

const getAllContent = async (req, res, next) => {
  try {
    const contents = await contentService.getAllContent();
    successResponse(res, 200, "Contents retrieved successfully", contents);
  } catch (error) {
    next(error);
  }
};

const getContentById = async (req, res, next) => {
  try {
    const content = await contentService.getContentWithGenres(req.params.id);
    successResponse(res, 200, "Content retrieved successfully", content);
  } catch (error) {
    next(error);
  }
};

const createContent = async (req, res, next) => {
  try {
    const result = await contentService.createContent(req.body);
    successResponse(res, 201, "Content created successfully", {
      insertId: result.insertId,
    });
  } catch (error) {
    next(error);
  }
};

const updateContent = async (req, res, next) => {
  try {
    await contentService.updateContent(req.params.id, req.body);
    successResponse(res, 200, "Content updated successfully");
  } catch (error) {
    next(error);
  }
};

const deleteContent = async (req, res, next) => {
  try {
    await contentService.deleteContent(req.params.id);
    successResponse(res, 200, "Content deleted successfully");
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllContent,
  getContentById,
  createContent,
  updateContent,
  deleteContent,
};
