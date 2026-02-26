const store = require('./tasks.store');

function list(req, res) {
  res.json(store.list());
}

function getById(req, res) {
  const task = store.get(req.params.id);
  if (!task) return res.status(404).json({ error: 'Not found' });
  res.json(task);
}

function create(req, res) {
  const { title, completed } = req.body;
  if (!title || typeof title !== 'string') {
    return res.status(400).json({ error: 'title is required and must be a string' });
  }
  const task = store.create({ title, completed: !!completed });
  res.status(201).json(task);
}

function update(req, res) {
  const { title, completed } = req.body;
  const updated = store.update(req.params.id, { title, completed });
  if (!updated) return res.status(404).json({ error: 'Not found' });
  res.json(updated);
}

function remove(req, res) {
  const ok = store.remove(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Not found' });
  res.status(204).end();
}

module.exports = { list, getById, create, update, remove };
