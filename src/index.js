// src/index.js
const express = require('express');
const config = require('../config');

const app = express();

app.get('/', (req, res) => {
  res.json({
    message: 'Hello!',
    env: config.env,
    app: config.appName,
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = app;