const prisma = require("../prismaClient");
const { successResponse, errorResponse } = require("../utils/responseHelper");

const getStates = async (req, res) => {
  try {
    const states = await prisma.state.findMany({
      orderBy: { name: "asc" }
    });

    return successResponse(res, states);
  } catch (error) {
    console.error("Error fetching states:", error);
    return errorResponse(res, "INTERNAL_ERROR", "Failed to fetch states");
  }
};

const getDistrictsByState = async (req, res) => {
  try {
    const stateId = Number(req.params.id);

    if (!stateId) {
      return errorResponse(res, "INVALID_QUERY", "Invalid state id", 400);
    }

    const districts = await prisma.district.findMany({
      where: { stateId },
      orderBy: { name: "asc" }
    });

    return successResponse(res, districts);
  } catch (error) {
    console.error("Error fetching districts:", error);
    return errorResponse(res, "INTERNAL_ERROR", "Failed to fetch districts");
  }
};

module.exports = {
  getStates,
  getDistrictsByState
};