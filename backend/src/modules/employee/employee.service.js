const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function createEmployee(orgId, name, email) {
  return prisma.employee.create({
    data: {
      name,
      email,
      organisationId: orgId
    }
  });
}

async function getEmployees(orgId) {
  return prisma.employee.findMany({
    where: { organisationId: orgId }
  });
}

async function updateEmployee(orgId, id, name, email) {
  // Ensure employee belongs to the organisation
  const employee = await prisma.employee.findFirst({
    where: { id, organisationId: orgId }
  });

  if (!employee) throw new Error("Employee not found");

  return prisma.employee.update({
    where: { id },
    data: { name, email }
  });
}

async function deleteEmployee(orgId, id) {
  const employee = await prisma.employee.findFirst({
    where: { id, organisationId: orgId }
  });

  if (!employee) throw new Error("Employee not found");

  return prisma.employee.delete({
    where: { id }
  });
}

module.exports = {
  createEmployee,
  getEmployees,
  updateEmployee,
  deleteEmployee
};
