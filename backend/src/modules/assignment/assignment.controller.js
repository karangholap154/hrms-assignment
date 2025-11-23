const {
  assignEmployeeToTeam,
  getAssignments,
  removeAssignment
} = require("./assignment.service");

const { createLog } = require("../logs/log.service");

async function assign(req, res) {
  try {
    const { employeeId, teamId } = req.body;

    const assignment = await assignEmployeeToTeam(
      req.orgId,
      Number(employeeId),
      Number(teamId)
    );

    // ✅ Log assignment
    await createLog(
      req.orgId,
      "ASSIGN_EMPLOYEE",
      `Employee ${employeeId} assigned to Team ${teamId}`
    );

    res.status(201).json(assignment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

async function list(req, res) {
  try {
    const assignments = await getAssignments(req.orgId);
    res.json(assignments);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

async function remove(req, res) {
  try {
    const { id } = req.params;

    await removeAssignment(req.orgId, Number(id));

    // ✅ Log removal
    await createLog(
      req.orgId,
      "REMOVE_ASSIGNMENT",
      `Assignment removed: ${id}`
    );

    res.json({ message: "Assignment removed" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

module.exports = { assign, list, remove };
