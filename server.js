const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");

// cron run
require("./cron/scheduler");

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.use("/api", taskRoutes);

app.listen(5000, () => {
  console.log("Server running ");
});