const { registerOrganisation, loginOrganisation } = require("./auth.service");

async function register(req, res) {
  try {
    const { name, email, password } = req.body;
    const org = await registerOrganisation(name, email, password);
    res.status(201).json({ message: "Organisation registered", org });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    const data = await loginOrganisation(email, password);
    res.json({ message: "Login successful", ...data });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

module.exports = { register, login };
