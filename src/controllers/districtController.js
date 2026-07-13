const prisma = require("../prismaClient");
const { successResponse, errorResponse } = require("../utils/responseHelper");

const getSubdistrictsByDistrict = async (req, res) => {
  try {
    const districtId = Number(req.params.id);

    if (!districtId) {
      return errorResponse(res, "INVALID_QUERY", "Invalid district id", 400);
    }

    const subdistricts = await prisma.subDistrict.findMany({
      where: { districtId },
      orderBy: { name: "asc" }
    });

    return successResponse(res, subdistricts);
  } catch (error) {
    console.error("Error fetching subdistricts:", error);
    return errorResponse(res, "INTERNAL_ERROR", "Failed to fetch subdistricts");
  }
};

module.exports = {
  getSubdistrictsByDistrict
};