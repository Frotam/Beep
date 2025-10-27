import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";

dotenv.config();

import companyRoutes from "./routes/company.js";
import queryRoutes from "./routes/queries.js";

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Hardcoded configuration
const PORT = 5000;

// Local MongoDB for Company and Employee data (as it was working before)
const MONGO_URI_LOCAL = "mongodb://127.0.0.1:27017/mydb";

// Use env var for primary DB, fallback to local
const MONGO_URI = process.env.MONGO_URI || MONGO_URI_LOCAL;

app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Make io available to routes
app.set('io', io);

// Routes
app.use("/api/company", companyRoutes);
app.use("/api/queries", queryRoutes);

// DB + server
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    server.listen(PORT, () => console.log(`🚀 Server http://localhost:${PORT}`));
  })
  .catch(err => { 
    console.error("MongoDB error:", err.message); 
    process.exit(1); 
  });
