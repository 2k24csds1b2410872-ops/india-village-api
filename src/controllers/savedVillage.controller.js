const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.saveVillage = async (req, res) => {
  try {
    const { villageId, villageName } = req.body;

    const savedVillage = await prisma.savedVillage.create({
      data: {
        villageId,
        villageName,
        userId: req.user.userId
      }
    });

    res.status(201).json(savedVillage);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};

exports.getSavedVillages = async (req, res) => {
  try {

    const villages = await prisma.savedVillage.findMany({
      where: {
        userId: req.user.userId
      },
      orderBy: {
        createdAt: "desc"
      }
    });

    res.json(villages);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};

exports.deleteSavedVillage = async (req, res) => {
  try {

    await prisma.savedVillage.delete({
      where: {
        id: req.params.id
      }
    });

    res.json({
      message: "Village removed successfully"
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};