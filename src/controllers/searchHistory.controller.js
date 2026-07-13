const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.saveSearch = async (req, res) => {
  try {
    const { query } = req.body;

    const search = await prisma.searchHistory.create({
      data: {
        query,
        userId: req.user.userId,
      },
    });

    res.status(201).json(search);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

exports.getSearchHistory = async (req, res) => {
  try {
    const searches = await prisma.searchHistory.findMany({
      where: {
        userId: req.user.userId,
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 10,
    });

    res.json(searches);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};