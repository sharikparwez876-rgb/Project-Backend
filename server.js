
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";
import briefRoutes from "./routes/briefRoutes.js";
dotenv.config();

import dns from 'dns';
//change DNS
 dns.setServers(["1.1.1.1" , "8.8.8.8"]);


const app = express();

// Middleware
const allowedOrigins = [
  process.env.CLIENT_URL,
  "http://localhost:5173",
  "https://project-frontend-3pbsexvg7-sharikparwez876-rgb.vercel.app"
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  }
}));

app.use(express.json({ limit: "1mb" }));

// Test route
app.get("/", (req, res) => {
  res.send("BriefReady Backend is Running!");
});

// API routes
app.use("/api/brief", briefRoutes);

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
