const { errorResponse } = require("../utils/response");

const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  errorResponse(res, err.status || 500, err.message || "Internal server error");
};

const notFound = (req, res, next) => {
  errorResponse(res, 404, `Route ${req.originalUrl} not found`);
};

module.exports = { errorHandler, notFound };
