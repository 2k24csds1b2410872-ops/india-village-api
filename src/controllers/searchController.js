const { successResponse, errorResponse } = require("../utils/responseHelper");
const prisma = require("../prismaClient");

const searchVillages = async (req, res) => {
  try {
    const q = req.query.q || "";

    const villages = await prisma.village.findMany({
      where: {
        name: {
          contains: q,
          mode: "insensitive"
        }
      },
      include: {
        subDistrict: {
          include: {
            district: {
              include: {
                state: true
              }
            }
          }
        }
      },
      take: 20
    });

    const result = villages.map((v) => ({
      value: v.id,
      label: v.name,
      fullAddress: `${v.name}, ${v.subDistrict.name}, ${v.subDistrict.district.name}, ${v.subDistrict.district.state.name}, India`
    }));

    successResponse(res, result);
  } catch (error) {
    console.error("Error searching villages:", error);
   return errorResponse(res, "INTERNAL_ERROR", "Failed to search villages");
  }
};

const autocompleteVillages = async (req, res) => {
  try {
    const q = req.query.q || "";
    const hierarchyLevel = req.query.hierarchyLevel || "village";

    if (q.trim().length < 2) {
      return res.status(400).json({
        success: false,
        error: {
          code: "INVALID_QUERY",
          message: "Search query must be at least 2 characters long"
        }
      });
    }

    if (hierarchyLevel !== "village") {
      return res.status(400).json({
        success: false,
        error: {
          code: "INVALID_QUERY",
          message: "Currently only village hierarchyLevel is supported"
        }
      });
    }

    const villages = await prisma.village.findMany({
      where: {
        name: {
          contains: q,
          mode: "insensitive"
        }
      },
      include: {
        subDistrict: {
          include: {
            district: {
              include: {
                state: true
              }
            }
          }
        }
      },
      take: 10
    });

    const result = villages.map((v) => ({
      value: `village_id_${v.id}`,
      label: v.name,
      fullAddress: `${v.name}, ${v.subDistrict.name}, ${v.subDistrict.district.name}, ${v.subDistrict.district.state.name}, India`,
      hierarchy: {
        village: v.name,
        subDistrict: v.subDistrict.name,
        district: v.subDistrict.district.name,
        state: v.subDistrict.district.state.name,
        country: "India"
      }
    }));

    successResponse(res, result);
  } catch (error) {
    console.error("Error in autocomplete:", error);
   return errorResponse(res, "INTERNAL_ERROR", "Failed to fetch autocomplete results");
  }
};

const filterVillages = async (req, res) => {
  try {

    const {
      stateId,
      districtId,
      subDistrictId,
      villageName
    } = req.query;

    const villages = await prisma.village.findMany({
      where: {
        ...(villageName && {
          name: {
            contains: villageName,
            mode: "insensitive"
          }
        }),

        ...(subDistrictId && {
          subDistrictId: parseInt(subDistrictId)
        }),

        ...(districtId && {
          subDistrict: {
            districtId: parseInt(districtId)
          }
        }),

        ...(stateId && {
          subDistrict: {
            district: {
              stateId: parseInt(stateId)
            }
          }
        })
      },

      include: {
        subDistrict: {
          include: {
            district: {
              include: {
                state: true
              }
            }
          }
        }
      },

      take: 50
    });

    res.json(villages);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};
module.exports = {
  searchVillages,
  autocompleteVillages,
  filterVillages
};