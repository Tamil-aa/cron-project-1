const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  name: String,
  schedule: String, // cron format
  status: {
    type: String,
    default: "pending"
  }
});

module.exports = mongoose.model("Task", taskSchema);