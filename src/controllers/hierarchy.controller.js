const prisma = require("../prismaClient");

exports.getDistrictsByState = async (req, res) => {
  try {
    const districts = await prisma.district.findMany({
      where: {
        stateId: parseInt(req.params.stateId)
      },
      select: {
        id: true,
        name: true
      },
      orderBy: {
        name: "asc"
      }
    });

    res.json(districts);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};

exports.getSubDistrictsByDistrict = async (req, res) => {
  try {
    const subDistricts = await prisma.subDistrict.findMany({
      where: {
        districtId: parseInt(req.params.districtId)
      },
      select: {
        id: true,
        name: true
      },
      orderBy: {
        name: "asc"
      }
    });

    res.json(subDistricts);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};

exports.getVillagesBySubDistrict = async (req, res) => {
  try {
    const villages = await prisma.village.findMany({
      where: {
        subDistrictId: parseInt(req.params.subDistrictId)
      },
      select: {
        id: true,
        name: true
      },
      take: 100,
      orderBy: {
        name: "asc"
      }
    });

    res.json(villages);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};