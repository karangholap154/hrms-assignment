const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function createLog(orgId, action, message) {
  return prisma.log.create({
    data: {
      action,
      message,
      createdBy: orgId
    }
  });
}

async function getLogs(orgId) {
  return prisma.log.findMany({
    where: { createdBy: orgId },
    orderBy: { createdAt: "desc" }
  });
}

module.exports = { createLog, getLogs };
