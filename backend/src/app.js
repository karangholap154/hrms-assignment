const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const authRoutes = require("./modules/auth/auth.routes");
app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  res.json({ message: "HRMS API is running ✅" });
});

const authMiddleware = require("./middlewares/auth.middleware");

app.get("/protected", authMiddleware, (req, res) => {
  res.json({ message: "You are authorized ✅", orgId: req.orgId });
});

const employeeRoutes = require("./modules/employee/employee.routes");
app.use("/employees", employeeRoutes);

const teamRoutes = require("./modules/team/team.routes");
app.use("/teams", teamRoutes);

const assignmentRoutes = require("./modules/assignment/assignment.routes");
app.use("/assignments", assignmentRoutes);

const logRoutes = require("./modules/logs/log.routes");
app.use("/logs", logRoutes);




module.exports = app;
