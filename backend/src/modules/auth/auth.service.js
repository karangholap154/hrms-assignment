const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { createLog } = require("../logs/log.service");

const prisma = new PrismaClient();

async function registerOrganisation(name, email, password) {
  const existingOrg = await prisma.organisation.findUnique({ where: { email } });
  if (existingOrg) throw new Error("Organisation already exists");

  const hashedPassword = await bcrypt.hash(password, 10);

  const organisation = await prisma.organisation.create({
    data: { name, email, password: hashedPassword }
  });

  return organisation;
}

async function loginOrganisation(email, password) {
  const organisation = await prisma.organisation.findUnique({ where: { email } });
  if (!organisation) throw new Error("Invalid email or password");

  const isMatch = await bcrypt.compare(password, organisation.password);
  if (!isMatch) throw new Error("Invalid email or password");

  const token = jwt.sign(
    { orgId: organisation.id },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  // ✅ Log login
  await createLog(organisation.id, "LOGIN", `Organisation logged in: ${organisation.email}`);

  return { token, organisation };
}

module.exports = {
  registerOrganisation,
  loginOrganisation
};
