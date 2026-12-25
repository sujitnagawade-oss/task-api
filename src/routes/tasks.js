const router = require("express").Router();
const { tasks, findById, createId  } = require("../store");
const validateTask = require("../validate");

router.get("/", (req, res) => {
  res.json(tasks);
});

router.get("/:id", (req, res) => {
  const task = findById(Number(req.params.id));
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});

router.post("/", (req, res) => {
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

module.exports = router;