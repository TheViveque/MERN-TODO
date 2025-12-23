import express from "express";
import { createTodo, deleteTodo, getTodos,updateTodo } from "../controller/todo_controller.js";
import { authenticate }  from "../middleware/authorize.js";

// router instance of express
const router = express.Router();



router.post("/create",authenticate, createTodo);
router.get("/fetch",authenticate,getTodos);
router.put("/update/:id",authenticate,updateTodo);
router.delete("/delete/:id",authenticate,deleteTodo);

export default router;