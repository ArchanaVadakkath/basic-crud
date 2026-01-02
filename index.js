import express from "express";
import dotenv from "dotenv";
import connectDB from "./db/db.js";
import todoRoutes from "./router/todo_route.js";
dotenv.config();
connectDB();
const app = express();
app.use(express.json());
const port = process.env.PORT || 3000;
app.use("/api/todos", todoRoutes);

app.use("/api/todos", todoRoutes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
