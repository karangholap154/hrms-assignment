const {
  createTeam,
  getTeams,
  updateTeam,
  deleteTeam
} = require("./team.service");

const { createLog } = require("../logs/log.service");

async function create(req, res) {
  try {
    const { name } = req.body;
    const team = await createTeam(req.orgId, name);

    // ✅ Log create
    await createLog(req.orgId, "CREATE_TEAM", `Team created: ${name}`);

    res.status(201).json(team);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

async function list(req, res) {
  try {
    const teams = await getTeams(req.orgId);
    res.json(teams);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

async function update(req, res) {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const team = await updateTeam(req.orgId, Number(id), name);

    // ✅ Log update
    await createLog(req.orgId, "UPDATE_TEAM", `Team updated: ${id}`);

    res.json(team);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

async function remove(req, res) {
  try {
    const { id } = req.params;

    await deleteTeam(req.orgId, Number(id));

    // ✅ Log delete
    await createLog(req.orgId, "DELETE_TEAM", `Team deleted: ${id}`);

    res.json({ message: "Team deleted" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

module.exports = { create, list, update, remove };
