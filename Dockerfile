# Production Dockerfile for AeroGuard AI Backend
FROM node:22-slim

WORKDIR /app

# Install build dependencies for native modules (sqlite3)
RUN apt-get update && apt-get install -y python3 make g++ && rm -rf /var/lib/apt/lists/*

# Copy package manifests and install dependencies
COPY package*.json ./
RUN npm install

# Copy application source
COPY . .

# Build frontend if present (falls back gracefully)
RUN npm run build || true

ENV NODE_ENV=production
ENV PORT=5000
EXPOSE 5000 8080 10000

CMD ["npm", "run", "server"]
