const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function createTeam(orgId, name) {
  return prisma.team.create({
    data: {
      name,
      organisationId: orgId
    }
  });
}

async function getTeams(orgId) {
  return prisma.team.findMany({
    where: { organisationId: orgId }
  });
}

async function updateTeam(orgId, id, name) {
  const team = await prisma.team.findFirst({
    where: { id, organisationId: orgId }
  });

  if (!team) throw new Error("Team not found");

  return prisma.team.update({
    where: { id },
    data: { name }
  });
}

async function deleteTeam(orgId, id) {
  const team = await prisma.team.findFirst({
    where: { id, organisationId: orgId }
  });

  if (!team) throw new Error("Team not found");

  return prisma.team.delete({
    where: { id }
  });
}

module.exports = {
  createTeam,
  getTeams,
  updateTeam,
  deleteTeam
};
