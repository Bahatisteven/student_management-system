import express, { Router } from "express";
import {
    createAttendance,
    getAllAttendance,
    getAttendance,
    getAttendanceByStudent,
} from "../controllers";
import { authenticateToken, isAdmin, isStudent } from "@/middlewares";

export const attendanceRouter: Router = express.Router();

attendanceRouter.post("/attendance", authenticateToken, isStudent, createAttendance);
attendanceRouter.get("/students/:studentId/attendance",authenticateToken, isStudent, getAttendanceByStudent);

// admin only routes
attendanceRouter.get("/attendance", authenticateToken, getAllAttendance);
attendanceRouter.get("/attendance/:attendanceId",authenticateToken, getAttendance);

