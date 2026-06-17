const userModel = require("../models/userModel");

const register = async ({ username, password }) => {
  // Cek username sudah ada atau belum
  const existingUser = await userModel.findByUsername(username);
  if (existingUser) throw { status: 400, message: "Username already exists" };

  const result = await userModel.create({ username, password });
  return result;
};

const login = async ({ username, password }) => {
  // Cek username ada atau tidak
  const user = await userModel.findByUsername(username);
  if (!user) throw { status: 404, message: "User not found" };

  // Cek password cocok atau tidak
  if (user.password !== password)
    throw { status: 401, message: "Wrong password" };

  return user;
};

module.exports = { register, login };
