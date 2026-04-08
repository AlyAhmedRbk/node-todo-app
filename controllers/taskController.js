const { v4: uuidv4 } = require("uuid");
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/tasks.json");

// Load tasks
let tasks = [];
if (fs.existsSync(filePath)) {
  tasks = JSON.parse(fs.readFileSync(filePath));
}

// Save tasks
const saveTasks = () => {
  fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2));
};

// Render UI
exports.renderHome = (req, res) => {
  res.render("index", { tasks });
};

// GET
exports.getTasks = (req, res) => {
  res.json(tasks);
};

// CREATE
exports.createTask = (req, res) => {
  const { title, description } = req.body;

  const newTask = {
    id: uuidv4(),
    title,
    description,
    status: "pending",
    createdAt: new Date().toLocaleString()
  };

  tasks.push(newTask);
  saveTasks();

  res.redirect("/");
};

// UPDATE
exports.updateTask = (req, res) => {
  const { id } = req.params;
  const { title, description, status } = req.body;

  tasks = tasks.map(task =>
    task.id === id
      ? { ...task, title, description, status }
      : task
  );

  saveTasks();
  res.json({ message: "Updated" });
};

// DELETE
exports.deleteTask = (req, res) => {
  const { id } = req.params;

  tasks = tasks.filter(task => task.id !== id);
  saveTasks();

  res.json({ message: "Deleted" });
};