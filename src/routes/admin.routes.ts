import express, { Router } from "express";
import { 
    getPendingAttendanceController,
    getApprovedAttendanceController,
    getExcusedAttendanceController,
    rejectAttendanceController,
 } from "@/controllers";
 import { authenticateToken, isAdmin } from "@/middlewares";

export const adminRouter: Router = express.Router();

adminRouter.use(authenticateToken, isAdmin);

adminRouter.get("/admin/attendance/pending", getPendingAttendanceController);
adminRouter.patch("/admin/attendance/:attendanceId/approve", getApprovedAttendanceController);
adminRouter.patch("/admin/attendance/:attendanceId/excuse", getExcusedAttendanceController);
adminRouter.patch("/admin/attendance/:attendanceId/reject", rejectAttendanceController);


