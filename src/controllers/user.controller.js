const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();


exports.profile = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id: req.user.userId
      },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true
      }
    });

    res.json(user);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};


exports.userStats = async (req, res) => {
  try {

    const totalSearches = await prisma.searchHistory.count({
      where: {
        userId: req.user.userId
      }
    });

    const lastSearch = await prisma.searchHistory.findFirst({
      where: {
        userId: req.user.userId
      },
      orderBy: {
        createdAt: "desc"
      }
    });

    res.json({
      totalSearches,
      lastSearch: lastSearch?.query || null
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};



exports.searchHistory = async (req, res) => {
  try {

    const history = await prisma.searchHistory.findMany({
      where: {
        userId: req.user.userId
      },
      orderBy: {
        createdAt: "desc"
      }
    });

    res.json(history);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};