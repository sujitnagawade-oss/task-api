const tasks = [];
let nextId = 1;
const findById = (id) => tasks.find((task) => task.id === id);
const createId = () => nextId++;

module.exports = { tasks, findById, createId };