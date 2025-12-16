import express, { Router } from "express";
import {
  createStudentController,
  getAllStudentsController,
  getStudentController,
  updateStudentController,
  deleteStudentController,
} from "@/controllers/studentController";
import { authenticateToken, isAdmin } from "@/middlewares";

const studentRouter: Router = express.Router();

studentRouter.post("/students", authenticateToken, isAdmin, createStudentController);
studentRouter.get("/students", authenticateToken, isAdmin, getAllStudentsController);
studentRouter.get("/students/:studentId", authenticateToken, isAdmin, getStudentController);
studentRouter.patch("/students/:studentId", authenticateToken, isAdmin, updateStudentController);
studentRouter.delete("/students/:studentId", authenticateToken, isAdmin, deleteStudentController);

export { studentRouter };
