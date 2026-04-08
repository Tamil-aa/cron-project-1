const express = require("express");
const router = express.Router();
const { createTask, getTasks } = require("../controllers/taskController");

router.post("/task", createTask);
router.get("/task", getTasks);

module.exports = router;