import { Router } from "express";
import {
  allData,
  createTodo,
  specificData,
} from "../controller/todo_controller.js";

const router = Router();
router.post("/create-Todo", createTodo);
router.get("/all-data", allData);
router.get("/specific-data/:id", specificData);

export default router;
