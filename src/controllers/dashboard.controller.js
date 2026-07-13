const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.getDashboard = async (req, res) => {
  try {
    const states = await prisma.state.count();
    const districts = await prisma.district.count();
    const subDistricts = await prisma.subDistrict.count();
    const villages = await prisma.village.count();

    const totalSearches = await prisma.searchHistory.count();

    res.json({
      totalStates: states,
      totalDistricts: districts,
      totalSubDistricts: subDistricts,
      totalVillages: villages,
      totalSearches,
      user: req.user
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};
exports.getRecentSearches = async (req, res) => {
  try {

    const recentSearches = await prisma.searchHistory.findMany({
      orderBy: {
        createdAt: "desc"
      },
      take: 10
    });

    res.json(recentSearches);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};
exports.getTopSearches = async (req, res) => {
  try {

    const searches = await prisma.searchHistory.groupBy({
      by: ["query"],
      _count: {
        query: true
      },
      orderBy: {
        _count: {
          query: "desc"
        }
      },
      take: 5
    });

    res.json(searches);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};
exports.getApiLogsSummary = async (req, res) => {
  try {
    const totalApiCalls = await prisma.apiLog.count();

    res.json({
      totalApiCalls
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
}; 
exports.getRecentApiLogs = async (req, res) => {
  try {

    const logs = await prisma.apiLog.findMany({
      orderBy: {
        createdAt: "desc"
      },
      take: 10
    });

    res.json(logs);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};
exports.getTopEndpoints = async (req, res) => {
  try {

    const endpoints = await prisma.apiLog.groupBy({
      by: ["endpoint"],
      _count: {
        endpoint: true
      },
      orderBy: {
        _count: {
          endpoint: "desc"
        }
      },
      take: 5
    });

    res.json(endpoints);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};
exports.getApiStats = async (req, res) => {
  try {

    const successRequests = await prisma.apiLog.count({
      where: {
        statusCode: {
          gte: 200,
          lt: 400
        }
      }
    });

    const failedRequests = await prisma.apiLog.count({
      where: {
        statusCode: {
          gte: 400
        }
      }
    });

    res.json({
      successRequests,
      failedRequests
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};
exports.getSearchAnalytics = async (req, res) => {
  try {

    const totalSearches = await prisma.searchHistory.count();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const searchesToday = await prisma.searchHistory.count({
      where: {
        createdAt: {
          gte: today
        }
      }
    });

    const mostActiveUser = await prisma.searchHistory.groupBy({
      by: ["userId"],
      _count: {
        userId: true
      },
      orderBy: {
        _count: {
          userId: "desc"
        }
      },
      take: 1
    });

    res.json({
      totalSearches,
      searchesToday,
      mostActiveUser
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};