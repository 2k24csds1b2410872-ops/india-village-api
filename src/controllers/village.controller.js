const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.getVillageDetails = async (req, res) => {
  try {
    const village = await prisma.village.findUnique({
      where: {
        id: parseInt(req.params.id)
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
      }
    });

    if (!village) {
      return res.status(404).json({
        error: "Village not found"
      });
    }

    res.json(village);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};