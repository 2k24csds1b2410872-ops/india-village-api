const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const requestLogger = (req, res, next) => {
  const start = Date.now();

  res.on("finish", async () => {
    try {
      const responseTime = Date.now() - start;

      console.log("Checking prisma model:", prisma.apiLog);

      await prisma.apiLog.create({
        data: {
          endpoint: req.originalUrl,
          method: req.method,
          statusCode: res.statusCode,
          responseTime: responseTime,
          apiKey: req.header("X-API-Key") || null,
          ipAddress: req.ip || null
        }
      });
    } catch (error) {
      console.error("Error saving API log:", error.message);
    }
  });

  next();
};

module.exports = requestLogger;