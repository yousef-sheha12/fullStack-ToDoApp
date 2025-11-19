const cors = require("cors");

const express = require("express");
const app = express();
app.use(cors());
const Task = require("./model");
app.use(express.json());

//Get All Tasks
app.get("/tasks", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

//Add Task
app.post("/tasks", async (req, res) => {
  const newTask = await Task.create(req.body);
  res.json(newTask);
});

//Update Task
app.put("/tasks/:id", async (req, res) => {
  try {
    const updated = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updated) return res.status(404).json({ error: "Task not found" });
    res.json(updated);
  } catch (err) {
    console.error("PUT /tasks/:id error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

//Delete Task
app.delete("/tasks/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

app.listen(3000, () => {
  console.log("server listening on port 3000");
});
