import express, { Router } from "express";
import {
    createAttendance,
    getAllAttendance,
    getAttendance,
    getAttendanceByStudent,
} from "../controllers";

const attendanceRouter: Router = express().router;

attendanceRouter.post("/attendance", createAttendance);
attendanceRouter.get("/attendance", getAllAttendance);
attendanceRouter.get("/attendance/:attendanceId", getAttendance);
attendanceRouter.get("/students/:studentId/attendance", getAttendanceByStudent);

export { attendanceRouter };
