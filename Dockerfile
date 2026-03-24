FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./

FROM base as development
RUN npm install
COPY . .
CMD [ "npx", "nodemon", "src/server.js" ]

FROM base as production
RUN npm ci --omit=dev
COPY src/ ./src/
COPY config/ ./config/
CMD [ "node", "src/server.js" ]