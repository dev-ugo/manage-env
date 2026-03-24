// src/server.js
const app = require('./index');
const config = require('../config');

app.listen(config.port, () => {
  console.log(`[${config.env}] Server running on port ${config.port}`);
});