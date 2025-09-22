import express from "express";
import "dotenv/config";
import { connectDB } from "./config/db.js";
import todoRoutes from "./routes/todo.routes.js";
import path from "path";

const app = express();

const PORT = process.env.PORT || 5000;
// Basic routes
app.use(express.json());
app.use("/api/todos", todoRoutes);

const __dirname = path.resolve();

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.json(__dirname, "/frontend/dist")));
  app.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
  });
}

app.listen(PORT, () => {
  connectDB();
  console.log(`Server running on port http://localhost:5000`);
});
