FROM node:18

WORKDIR /app

# Copy backend only
COPY backend/ ./backend
COPY frontend/ ./frontend

# Go inside backend
WORKDIR /app/backend

# Install dependencies
RUN npm install

EXPOSE 3000

CMD ["node", "server.js"]