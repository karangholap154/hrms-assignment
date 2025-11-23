const {
  createEmployee,
  getEmployees,
  updateEmployee,
  deleteEmployee
} = require("./employee.service");

const { createLog } = require("../logs/log.service");

async function create(req, res) {
  try {
    const { name, email } = req.body;
    const employee = await createEmployee(req.orgId, name, email);

    // ✅ Log create
    await createLog(req.orgId, "CREATE_EMPLOYEE", `Employee created: ${name}`);

    res.status(201).json(employee);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

async function list(req, res) {
  try {
    const employees = await getEmployees(req.orgId);
    res.json(employees);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

async function update(req, res) {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    const employee = await updateEmployee(req.orgId, Number(id), name, email);

    // ✅ Log update
    await createLog(req.orgId, "UPDATE_EMPLOYEE", `Employee updated: ${id}`);

    res.json(employee);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

async function remove(req, res) {
  try {
    const { id } = req.params;

    await deleteEmployee(req.orgId, Number(id));

    // ✅ Log delete
    await createLog(req.orgId, "DELETE_EMPLOYEE", `Employee deleted: ${id}`);

    res.json({ message: "Employee deleted" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

module.exports = { create, list, update, remove };
