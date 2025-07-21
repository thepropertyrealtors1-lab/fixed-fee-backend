require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const cors = require("cors");
const bodyParser = require("body-parser");

const emailRoutes = require("./routes/emailRoutes");

const app = express();
const PORT = process.env.PORT || 3005;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: "20mb" }));
app.use(bodyParser.urlencoded({ limit: "20mb", extended: true }));
app.use(cookieParser());
app.use(helmet());

// Routes
// Root Route
app.get("/", (req, res) => {
  res.send("Welcome to love your postcode backend!");
});

app.use("/api", emailRoutes);

// Error Handling Middleware
app.use((err, req, res, next) => {
  logger.error(`Error occurred: ${err.message}`);
  res.status(err.status || 500).json({
    error: {
      message: err.message || "Something went wrong",
    },
  });
});

// Start Server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// Export the app as a serverless function
// module.exports = app;
