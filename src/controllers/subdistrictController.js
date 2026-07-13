const prisma = require("../prismaClient");

const getVillagesBySubdistrict = async (req, res) => {
  try {
    const subDistrictId = Number(req.params.id);

    const villages = await prisma.village.findMany({
      where: { subDistrictId },
      orderBy: { name: "asc" },
      take: 100
    });

    res.json(villages);
  } catch (error) {
    console.error("Error fetching villages:", error);
    res.status(500).json({ error: "Failed to fetch villages" });
  }
};

module.exports = {
  getVillagesBySubdistrict
};