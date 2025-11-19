const express = require('express');
const app = express();
const cors = require("cors");
app.use(cors());
const mongoose = require("mongoose");
mongoose
  .connect("mongodb://localhost:27017/todoapp")
  .then(() => console.log("mongoDb connected"))
  .catch((err) => console.log(err));

const taskSchema = new mongoose.Schema({
    text:String,
    completed:Boolean
});

const Task = mongoose.model('Task' , taskSchema);
module.exports = Task;