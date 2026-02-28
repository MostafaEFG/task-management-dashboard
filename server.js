/**
 * Simple Express server to serve mock data for development
 */
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Read data files
const getTasksData = () => {
  const tasksPath = path.join(__dirname, '../data-fetching/tasks.json');
  return JSON.parse(fs.readFileSync(tasksPath, 'utf8'));
};

const getStatisticsData = () => {
  const statsPath = path.join(__dirname, '../data-fetching/statistics.json');
  return JSON.parse(fs.readFileSync(statsPath, 'utf8'));
};

//  Write tasks data
const saveTasksData = (data) => {
  const tasksPath = path.join(__dirname, '../data-fetching/tasks.json');
  fs.writeFileSync(tasksPath, JSON.stringify(data, null, 2));
};

// Routes
app.get('/statistics', (req, res) => {
  const data = getStatisticsData();
  res.json(data);
});

app.get('/tasks', (req, res) => {
  const data = getTasksData();
  res.json(data);
});

app.get('/tasks/:id', (req, res) => {
  const data = getTasksData();
  const task = data.tasks.find(t => t.id === req.params.id);
  if (task) {
    res.json(task);
  } else {
    res.status(404).json({ error: 'Task not found' });
  }
});

app.post('/tasks', (req, res) => {
  const data = getTasksData();
  const newTask = req.body;
  data.tasks.push(newTask);
  data.meta.totalCount = data.tasks.length;
  data.meta.lastUpdated = new Date().toISOString();
  saveTasksData(data);
  res.status(201).json(newTask);
});

app.patch('/tasks/:id', (req, res) => {
  const data = getTasksData();
  const index = data.tasks.findIndex(t => t.id === req.params.id);
  if (index !== -1) {
    data.tasks[index] = { ...data.tasks[index], ...req.body };
    data.meta.lastUpdated = new Date().toISOString();
    saveTasksData(data);
    res.json(data.tasks[index]);
  } else {
    res.status(404).json({ error: 'Task not found' });
  }
});

app.delete('/tasks/:id', (req, res) => {
  const data = getTasksData();
  const index = data.tasks.findIndex(t => t.id === req.params.id);
  if (index !== -1) {
    data.tasks.splice(index, 1);
    data.meta.totalCount = data.tasks.length;
    data.meta.lastUpdated = new Date().toISOString();
    saveTasksData(data);
    res.status(204).send();
  } else {
    res.status(404).json({ error: 'Task not found' });
  }
});

app.listen(PORT, () => {
  console.log(`\n🚀 Mock API server running at http://localhost:${PORT}`);
  console.log(`\n📊 Available endpoints:`);
  console.log(`   GET    http://localhost:${PORT}/statistics`);
  console.log(`   GET    http://localhost:${PORT}/tasks`);
  console.log(`   GET    http://localhost:${PORT}/tasks/:id`);
  console.log(`   POST   http://localhost:${PORT}/tasks`);
  console.log(`   PATCH  http://localhost:${PORT}/tasks/:id`);
  console.log(`   DELETE http://localhost:${PORT}/tasks/:id`);
  console.log(`\n✨ Server ready!\n`);
});
