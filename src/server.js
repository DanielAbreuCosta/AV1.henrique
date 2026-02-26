const express = require('express');
const tasksRouter = require('./tasks/tasks.router');

const app = express();

app.use(express.json());
app.use('/tasks', tasksRouter);

// simple health check
app.get('/', (req, res) => res.json({ ok: true }));

module.exports = app;
