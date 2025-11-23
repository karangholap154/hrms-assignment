const express = require("express");
const { assign, list, remove } = require("./assignment.controller");
const authMiddleware = require("../../middlewares/auth.middleware");

const router = express.Router();

router.post("/", authMiddleware, assign);
router.get("/", authMiddleware, list);
router.delete("/:id", authMiddleware, remove);

module.exports = router;
