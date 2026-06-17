const db = require("../config/database");

const findAll = async () => {
  const [rows] = await db.query("SELECT * FROM genre");
  return rows;
};

const findById = async (id) => {
  const [rows] = await db.query("SELECT * FROM genre WHERE genre_id = ?", [id]);
  return rows[0];
};

const create = async ({ genre_name }) => {
  const [result] = await db.query("INSERT INTO genre (genre_name) VALUES (?)", [
    genre_name,
  ]);
  return result;
};

const update = async (id, { genre_name }) => {
  const [result] = await db.query(
    "UPDATE genre SET genre_name = ? WHERE genre_id = ?",
    [genre_name, id],
  );
  return result;
};

const remove = async (id) => {
  const [result] = await db.query("DELETE FROM genre WHERE genre_id = ?", [id]);
  return result;
};

module.exports = { findAll, findById, create, update, remove };
