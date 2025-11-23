const express = require("express");
const { create, list, update, remove } = require("./employee.controller");
const authMiddleware = require("../../middlewares/auth.middleware");

const router = express.Router();

router.post("/", authMiddleware, create);
router.get("/", authMiddleware, list);
router.put("/:id", authMiddleware, update);
router.delete("/:id", authMiddleware, remove);

module.exports = router;
