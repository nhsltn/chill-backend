const db = require("../config/database");

const findAll = async () => {
  const [rows] = await db.query("SELECT * FROM episode");
  return rows;
};

const findById = async (id) => {
  const [rows] = await db.query("SELECT * FROM episode WHERE episode_id = ?", [
    id,
  ]);
  return rows[0];
};

const findByContentId = async (contentId) => {
  const [rows] = await db.query(
    "SELECT * FROM episode WHERE content_id = ? ORDER BY season_number, episode_number",
    [contentId],
  );
  return rows;
};

const create = async ({
  content_id,
  episode_title,
  episode_number,
  season_number,
  duration,
  video_url,
  short_description,
}) => {
  const [result] = await db.query(
    `INSERT INTO episode (content_id, episode_title, episode_number, season_number, duration, video_url, short_description)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      content_id,
      episode_title,
      episode_number,
      season_number,
      duration,
      video_url,
      short_description,
    ],
  );
  return result;
};

const update = async (
  id,
  {
    episode_title,
    episode_number,
    season_number,
    duration,
    video_url,
    short_description,
  },
) => {
  const [result] = await db.query(
    `UPDATE episode SET episode_title = ?, episode_number = ?, season_number = ?,
     duration = ?, video_url = ?, short_description = ?
     WHERE episode_id = ?`,
    [
      episode_title,
      episode_number,
      season_number,
      duration,
      video_url,
      short_description,
      id,
    ],
  );
  return result;
};

const remove = async (id) => {
  const [result] = await db.query("DELETE FROM episode WHERE episode_id = ?", [
    id,
  ]);
  return result;
};

module.exports = { findAll, findById, findByContentId, create, update, remove };
