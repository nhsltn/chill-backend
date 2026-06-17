const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/database");
const { errorHandler, notFound } = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/users", require("./routes/userRoutes"));
app.use("/contents", require("./routes/contentRoutes"));
app.use("/episodes", require("./routes/episodeRoutes"));
app.use("/genres", require("./routes/genreRoutes"));
app.use("/auth", require("./routes/authRoutes"));

// Health check
app.get("/", (req, res) => {
  res.json({ message: "🎬 Streaming API is running!" });
});

// Middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
