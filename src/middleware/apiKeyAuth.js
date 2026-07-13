const apiKeyAuth = (req, res, next) => {
  const apiKey = req.header("X-API-Key");

  if (!apiKey || apiKey !== process.env.API_KEY) {
    return res.status(403).json({
      success: false,
      error: {
        code: "INVALID_API_KEY",
        message: "API key missing or invalid"
      }
    });
  }

  next();
};

module.exports = apiKeyAuth;
