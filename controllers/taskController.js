const Task = require("../models/taskModel");

// Create Task
exports.createTask = async (req, res) => {
  try {
    const { name, schedule } = req.body;

    const task = new Task({ name, schedule });
    await task.save();

    res.status(201).json({
      success: true,
      message: "Task created",
      data: task
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// Get All Tasks
exports.getTasks = async (req, res) => {
  const tasks = await Task.find();

  res.json({
    success: true,
    data: tasks
  });
};