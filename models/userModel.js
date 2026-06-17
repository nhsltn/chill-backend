const db = require("../config/database");

const findAll = async () => {
  const [rows] = await db.query(
    "SELECT user_id, username, email, profile_picture, created_at, package_id, subscription_end_date FROM user",
  );
  return rows;
};

const findById = async (id) => {
  const [rows] = await db.query(
    "SELECT user_id, username, email, profile_picture, created_at, package_id, subscription_end_date FROM user WHERE user_id = ?",
    [id],
  );
  return rows[0];
};

const create = async ({ username, password }) => {
  const [result] = await db.query(
    "INSERT INTO user (username, password) VALUES (?, ?)",
    [username, password],
  );
  return result;
};

const update = async (
  id,
  { username, email, profile_picture, package_id, subscription_end_date },
) => {
  const [result] = await db.query(
    "UPDATE user SET username = ?, email = ?, profile_picture = ?, package_id = ?, subscription_end_date = ? WHERE user_id = ?",
    [username, email, profile_picture, package_id, subscription_end_date, id],
  );
  return result;
};

const remove = async (id) => {
  const [result] = await db.query("DELETE FROM user WHERE user_id = ?", [id]);
  return result;
};

const findByUsername = async (username) => {
  const [rows] = await db.query("SELECT * FROM user WHERE username = ?", [
    username,
  ]);
  return rows[0];
};

module.exports = { findAll, findById, findByUsername, create, update, remove };
