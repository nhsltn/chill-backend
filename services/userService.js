const userModel = require("../models/userModel");

const getAllUsers = async () => {
  const users = await userModel.findAll();
  return users;
};

const getUserById = async (id) => {
  const user = await userModel.findById(id);
  if (!user) throw { status: 404, message: "User not found" };
  return user;
};

const createUser = async (data) => {
  const result = await userModel.create(data);
  return result;
};

const updateUser = async (id, data) => {
  await getUserById(id);
  const result = await userModel.update(id, data);
  return result;
};

const deleteUser = async (id) => {
  await getUserById(id);
  const result = await userModel.remove(id);
  return result;
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
