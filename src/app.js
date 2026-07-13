const requestLogger = require("./middleware/requestLogger");
const express = require("express");
const cors = require("cors");
const path = require("path");
const rateLimit = require("express-rate-limit");
const swaggerUi = require("swagger-ui-express");
const swaggerSpecs = require("./swagger");

const apiKeyAuth = require("./middleware/apiKeyAuth");
const stateRoutes = require("./routes/stateRoutes");
const districtRoutes = require("./routes/districtRoutes");
const subdistrictRoutes = require("./routes/subdistrictRoutes");
const searchRoutes = require("./routes/searchRoutes");
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const app = express();
const dashboardRoutes = require("./routes/dashboard.routes");
const searchHistoryRoutes = require("./routes/searchHistory.routes");
const savedVillageRoutes = require("./routes/savedVillage.routes");
const villageRoutes = require("./routes/village.routes");
const hierarchyRoutes = require("./routes/hierarchy.routes");
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    success: false,
    error: {
      code: "RATE_LIMITED",
      message: "Too many requests, please try again later"
    }
  }
});

app.use(limiter);
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));
app.use(requestLogger);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpecs));
app.use("/v1/auth", authRoutes);
app.use("/v1/states", apiKeyAuth, stateRoutes);
app.use("/v1/districts", apiKeyAuth, districtRoutes);
app.use("/v1/subdistricts", apiKeyAuth, subdistrictRoutes);
app.use("/v1", apiKeyAuth, searchRoutes);
app.use("/v1/user", userRoutes);
app.use("/v1/dashboard", dashboardRoutes);
app.use("/v1/search-history", searchHistoryRoutes);
app.use("/v1/saved-villages", savedVillageRoutes);
app.use("/v1/village", villageRoutes);
app.use("/v1", apiKeyAuth, hierarchyRoutes);

module.exports = app;
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
