import { Request, Response } from "express";
import { ResponseService } from "@/utils";
import {
    getPendingAttendance,
    approveAttendance,
    excusedAttendance,
    rejectAttendance
} from "@/services"
import { AuthRequest } from "@/middlewares";

const response = new ResponseService();

export const getPendingAttendanceController = async (req: Request , res: Response) => {
    try {
        const pendingRecord = await getPendingAttendance();
        response.response({
            res,
            data: pendingRecord,
            success: true,
            statusCode: 200,
            message: "Pending attendance records fetched successfully"
        });
    } catch(error) {
        response.response({
            res,
            statusCode: 500,
            message: "failed to fetch attendance records",
            error, 
        });
    }
}


export const getApprovedAttendanceController = async (req: Request, res: Response ) => {
    try {
        const { attendanceId } = req.params;
       
        const adminId = (req as AuthRequest).user?.id;
        if(!adminId) {
            return res.status(401).json({ message: "Authentication required"});
        }

        const updatedAttendance = await approveAttendance(attendanceId, adminId);

        if(!updatedAttendance) {
            return res.status(404).json({
                message: "attendance record not found"
            })
        }

        response.response({
            res,
            data: updatedAttendance,
            success: true,
            statusCode: 200,
            message: "Attendance approved successfully"
        })
    } catch(error) {
        const { stack } = error as Error;
        response.response({
            res,
            statusCode: 500,
            message: "Failed to approve attendance",
            error: stack
        });
    }
}

export const getExcusedAttendanceController = async (req: Request, res: Response ) => {
    try {
        const { attendanceId } = req.params;
        const adminId = (req as AuthRequest).user?.id;
        if (!adminId) {
            return res.status(401).json({ message: "Admin authentication required"});
        }

        const getAttendance = await excusedAttendance(attendanceId, adminId);
        if (!getAttendance) {
            return res.status(401).json({ message: "Attendance record not found"})
        }
        response.response({
            res,
            data: getAttendance,
            statusCode: 200,
            message: "Student marked as excused",
        })
    } catch(error){
        const { message, stack } = error as Error;
        response.response({
            res,
            statusCode: 500,
            message,
            error: stack
        })
    }
}


export const rejectAttendanceController = async (req: Request, res: Response) => {
    try {
        const { attendanceId } = req.params;
        const adminId = (req as AuthRequest).user?.id;
        if(!adminId) {
            return res.status(401).json({ message: "Admin authentication required"});
        };

        const updatedAttendance = await rejectAttendance(attendanceId, adminId);
        if (!updatedAttendance) {
            return res.status(403).json({ message: "Attendance record not found"});
        }
        response.response({
            res,
            data: updatedAttendance,
            success: true,
            statusCode: 200,
            message: "attendance marked as absent"
        });
    } catch(error) {
        const { message, stack } = error as Error;
        response.response({
            res,
            statusCode: 500,
            message,
            error: stack
        })
    }
}
