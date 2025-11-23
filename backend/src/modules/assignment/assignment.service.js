const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function assignEmployeeToTeam(orgId, employeeId, teamId) {
  // ✅ Check employee belongs to the organisation
  const employee = await prisma.employee.findFirst({
    where: { id: employeeId, organisationId: orgId }
  });
  if (!employee) throw new Error("Employee not found");

  // ✅ Check team belongs to the organisation
  const team = await prisma.team.findFirst({
    where: { id: teamId, organisationId: orgId }
  });
  if (!team) throw new Error("Team not found");

  // ✅ Check for duplicate assignment
  const existing = await prisma.assignment.findFirst({
    where: { employeeId, teamId }
  });
  if (existing) throw new Error("Employee already assigned to this team");

  return prisma.assignment.create({
    data: { employeeId, teamId }
  });
}

async function getAssignments(orgId) {
  return prisma.assignment.findMany({
    where: {
      employee: { organisationId: orgId }
    },
    include: {
      employee: true,
      team: true
    }
  });
}

async function removeAssignment(orgId, assignmentId) {
  const assignment = await prisma.assignment.findFirst({
    where: {
      id: assignmentId,
      employee: { organisationId: orgId }
    }
  });

  if (!assignment) throw new Error("Assignment not found");

  return prisma.assignment.delete({
    where: { id: assignmentId }
  });
}

module.exports = {
  assignEmployeeToTeam,
  getAssignments,
  removeAssignment
};
