const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();
const path = require('path');

// Serve frontend folder
app.use(express.static(path.join(__dirname, '../frontend')));


app.use(cors());
app.use(express.json());

const dataFile = './data.json';

// Helper to read data
const readData = () => {
  return JSON.parse(fs.readFileSync(dataFile, 'utf-8'));
};

// Helper to write data
const writeData = (data) => {
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
};

// ✅ GET all items
app.get('/api/items', (req, res) => {
  res.json(readData());
});

// ✅ POST new item
app.post('/api/items', (req, res) => {
  const data = readData();
  const newItem = { id: Date.now(), name: req.body.name };
  data.push(newItem);
  writeData(data);
  res.status(201).json(newItem);
});

// ✅ PUT update item
app.put('/api/items/:id', (req, res) => {
  const data = readData();
  const item = data.find(i => i.id == req.params.id);
  if (!item) return res.status(404).json({ message: 'Item not found' });
  item.name = req.body.name;
  writeData(data);
  res.json(item);
});

// ✅ DELETE item
app.delete('/api/items/:id', (req, res) => {
  let data = readData();
  data = data.filter(i => i.id != req.params.id);
  writeData(data);
  res.json({ message: 'Item deleted' });

  app.get('/', (req, res) => {
  res.send('🚀 API server is running. Use /api/items for CRUD operations.');
});

});

app.listen(4000, () => console.log('🚀 Server running on http://localhost:4000'));
