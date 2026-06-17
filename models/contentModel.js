const db = require("../config/database");

const findAll = async () => {
  const [rows] = await db.query("SELECT * FROM content");
  return rows;
};

const findById = async (id) => {
  const [rows] = await db.query("SELECT * FROM content WHERE content_id = ?", [
    id,
  ]);
  return rows[0];
};

const findByIdWithGenres = async (id) => {
  const [rows] = await db.query(
    `SELECT c.*, GROUP_CONCAT(g.genre_name) AS genres
     FROM content c
     LEFT JOIN content_genre cg ON c.content_id = cg.content_id
     LEFT JOIN genre g ON cg.genre_id = g.genre_id
     WHERE c.content_id = ?
     GROUP BY c.content_id`,
    [id],
  );
  return rows[0];
};

const create = async ({
  title,
  description,
  thumbnail,
  poster,
  trailer_url,
  rating,
  type,
  release_status,
  release_year,
  duration,
  cast,
  producer,
  language,
}) => {
  const [result] = await db.query(
    `INSERT INTO content (title, description, thumbnail, poster, trailer_url, rating, type, release_status, release_year, duration, cast, producer, language)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      title,
      description,
      thumbnail,
      poster,
      trailer_url,
      rating,
      type,
      release_status,
      release_year,
      duration,
      cast,
      producer,
      language,
    ],
  );
  return result;
};

const update = async (
  id,
  {
    title,
    description,
    thumbnail,
    poster,
    trailer_url,
    rating,
    type,
    release_status,
    release_year,
    duration,
    cast,
    producer,
    language,
  },
) => {
  const [result] = await db.query(
    `UPDATE content SET title = ?, description = ?, thumbnail = ?, poster = ?, trailer_url = ?,
     rating = ?, type = ?, release_status = ?, release_year = ?, duration = ?,
     cast = ?, producer = ?, language = ?
     WHERE content_id = ?`,
    [
      title,
      description,
      thumbnail,
      poster,
      trailer_url,
      rating,
      type,
      release_status,
      release_year,
      duration,
      cast,
      producer,
      language,
      id,
    ],
  );
  return result;
};

const remove = async (id) => {
  const [result] = await db.query("DELETE FROM content WHERE content_id = ?", [
    id,
  ]);
  return result;
};

module.exports = {
  findAll,
  findById,
  findByIdWithGenres,
  create,
  update,
  remove,
};
