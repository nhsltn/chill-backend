const userService = require("../services/userService");
const { successResponse, errorResponse } = require("../utils/response");

const getAllUsers = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers();
    successResponse(res, 200, "Users retrieved successfully", users);
  } catch (error) {
    next(error);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.params.id);
    successResponse(res, 200, "User retrieved successfully", user);
  } catch (error) {
    next(error);
  }
};

const createUser = async (req, res, next) => {
  try {
    const result = await userService.createUser(req.body);
    successResponse(res, 201, "User created successfully", {
      insertId: result.insertId,
    });
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {
    await userService.updateUser(req.params.id, req.body);
    successResponse(res, 200, "User updated successfully");
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    await userService.deleteUser(req.params.id);
    successResponse(res, 200, "User deleted successfully");
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
