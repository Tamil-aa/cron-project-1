const cron = require("node-cron");
const Task = require("../models/taskModel");

cron.schedule("* * * * *", async () => {
  console.log("Checking tasks...");

  const tasks = await Task.find();

  tasks.forEach((task) => {
    if (cron.validate(task.schedule)) {
      cron.schedule(task.schedule, () => {
        console.log(`Running Task: ${task.name}`);
      });
    }
  });
});