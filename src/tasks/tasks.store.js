const { v4: uuidv4 } = require('uuid');

const tasks = new Map();

function list() {
  return Array.from(tasks.values());
}

function get(id) {
  return tasks.get(id) || null;
}

function create({ title, completed = false }) {
  const id = uuidv4();
  const task = { id, title, completed: !!completed };
  tasks.set(id, task);
  return task;
}

function update(id, { title, completed }) {
  const existing = tasks.get(id);
  if (!existing) return null;
  if (title !== undefined) existing.title = title;
  if (completed !== undefined) existing.completed = !!completed;
  tasks.set(id, existing);
  return existing;
}

function remove(id) {
  return tasks.delete(id);
}

function clear() {
  tasks.clear();
}

module.exports = { list, get, create, update, remove, clear };
