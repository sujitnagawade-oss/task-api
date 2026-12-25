const router = require("express").Router();
const { tasks, findById, createId  } = require("../store");
const validateTask = require("../validate");
const queryTasks = require("../query");
const { authenticate, authorize } = require("../auth");

router.get("/", (req, res) => {
  const result = queryTasks(tasks, req.query);
  if (!result) return res.status(400).json({ error: "Invalid query parameters" });
  res.json(result);
});

router.get("/:id", (req, res) => {
  const task = findById(Number(req.params.id));
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});

router.post("/", authenticate, (req, res) => {
  const errors = validateTask(req.body);
  if (errors.length) return res.status(400).json({ errors });

  const { title, description, completed = false } = req.body;
  const task = {
    id: createId(),
    title: title.trim(),
    description: description.trim(),
    completed,
  };
  tasks.push(task);
  res.status(201).json(task);
});

router.put("/:id", authenticate, (req, res) => {
  const task = findById(Number(req.params.id));
  if (!task) return res.status(404).json({ error: "Task not found" });

  const errors = validateTask(req.body);
  if (errors.length) return res.status(400).json({ errors });

  const { title, description, completed = task.completed } = req.body;
  Object.assign(task, {
    title: title.trim(),
    description: description.trim(),
    completed,
  });
  res.json(task);
});

router.delete("/:id", authenticate, authorize("admin"), (req, res) => {
  const index = tasks.findIndex((task) => task.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Task not found" });

  tasks.splice(index, 1);
  res.status(204).end();
});

module.exports = router;