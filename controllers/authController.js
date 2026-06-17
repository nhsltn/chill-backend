const authService = require("../services/authService");
const { successResponse } = require("../utils/response");

const register = async (req, res, next) => {
  try {
    const result = await authService.register(req.body);
    successResponse(res, 201, "Register successful", {
      insertId: result.insertId,
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const user = await authService.login(req.body);
    successResponse(res, 200, "Login successful", {
      user_id: user.user_id,
      username: user.username,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login };
