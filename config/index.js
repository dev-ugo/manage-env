// config/index.js
require('dotenv').config({ path: `.env.${process.env.APP_ENV || 'dev'}` });

const config = {
  env: process.env.NODE_ENV,
  port: parseInt(process.env.PORT) || 3000,
  appName: process.env.APP_NAME,
};

const required = ['APP_NAME', 'NODE_ENV'];
for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Variable d'environnement manquante : ${key}`);
  }
}

module.exports = config;