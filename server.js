import express from "express";
import dotenv from "dotenv";
import connectDB from "./DB/connection.js";
import userRouter from "./routes/User.routes.js";
import blogRouter from "./routes/blog.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: [
      "https://blog-post-gbl5.onrender.com",
      "http://localhost:5173"
    ],
    credentials: true,
  })
);

// Connect to the database
connectDB();

// Routes
app.get("/", (req, res) => {
  res.send("Welcome to the Omnify Backend API");
});
app.use("/api/user", userRouter);
app.use("/api/blog", blogRouter);

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});