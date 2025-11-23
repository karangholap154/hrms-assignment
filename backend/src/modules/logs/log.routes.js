const express = require("express");
const { getLogs } = require("./log.service");
const authMiddleware = require("../../middlewares/auth.middleware");

const router = express.Router();

router.get("/", authMiddleware, async (req, res) => {
  try {
    const logs = await getLogs(req.orgId);
    res.json(logs);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
