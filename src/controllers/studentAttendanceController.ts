import { Request, Response } from "express";

import { ResponseService, transformAttendanceToInterface } from "@/utils";
import { 
    createStudentAttendance, 
    findStudentAttendance, 
    getAllStudentAttendance, 
    getStudentAttendanceByStudentId 
} from "@/services";
import { StudentAttendanceInterface } from "@/types";

const response = new ResponseService();

export const createAttendance = async (req: Request, res: Response) => {
    try {
        const { studentId, reason, status, date } = req.body;
    
        if (!studentId || !status || !date) {
        return res.status(400).json({
            message: "Missing required fields: studentId, status, and date are required",
        });
        }
    
        const attendance = await createStudentAttendance({
        studentId,
        reason: reason || "",
        status,
        date: new Date(date),
        });
    
        response.response({
        res,
        data: attendance,
        success: true,
        statusCode: 201,
        message: "Attendance created successfully",
        });
    } catch (error) {
        const { message, stack } = error as Error;
        response.response({
        res,
        statusCode: 500,
        message,
        error: stack,
        });
    }
};










export const getAllAttendance = async (req: Request, res: Response) => {
    try {
        const attendanceRecords = await getAllStudentAttendance();
        const transformedData = attendanceRecords.map(transformAttendanceToInterface);
        
        response.response<StudentAttendanceInterface[]>({
            res,
            data: transformedData,
            success: true,
            statusCode: 200,
            message: "Attendance records fetched successfully",
        });
    } catch (error) {
        const { message, stack } = error as Error;
        response.response({
            res,
            statusCode: 500,
            message,
            error: stack,
        });
    }
};

export const getAttendance = (req: Request, res: Response) => {
    try {
        const { attendanceId } = req.params;

        const attendance = findStudentAttendance(attendanceId);

        if (!attendance) {
            return res.status(404).json({
                message: "Attendance record not found",
            });
        }

        response.response({
            res,
            data: attendance,
            message: "Attendance record fetched successfully",
        });
    } catch (error) {
        const { message, stack } = error as Error;
        response.response({
            res,
            statusCode: 500,
            message,
            error: stack,
        });
    }
};

export const getAttendanceByStudent = async (req: Request, res: Response) => {
    try {
        const { studentId } = req.params;

        const attendanceRecords = await getStudentAttendanceByStudentId(studentId);
        const transformedData = attendanceRecords.map(transformAttendanceToInterface);

        response.response<StudentAttendanceInterface[]>({
            res,
            data: transformedData,
            success: true,
            statusCode: 200,
            message: "Student attendance records fetched successfully",
        });
    } catch (error) {
        const { message, stack } = error as Error;
        response.response({
            res,
            statusCode: 500,
            message,
            error: stack,
        });
    }
};
