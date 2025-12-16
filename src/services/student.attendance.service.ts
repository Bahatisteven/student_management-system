import { AttendanceModal, IAttendance } from "@/models";
import mongoose, { Types } from "mongoose";


export const createStudentAttendance = async ({
    studentId,
    reason = "",
    type = "regular",
    status = "pending",
    date,
}: {
    studentId: string;
    reason?: string;
    type?: "regular" | "leave request";
    status?: "present" | "absent" | "excused" | "pending";
    date: Date;
}): Promise<IAttendance> => {
    try {
        const newAttendance = new AttendanceModal({
        studentId: new mongoose.Types.ObjectId(studentId),
        reason,
        type,
        status,
        date,
        });

        await newAttendance.save();
        
        return newAttendance;
    } catch (error) {
        throw error;
    }
};


export const getAllStudentAttendance = async (): Promise<IAttendance[]> => {
    try {
        const attendanceRecords = await AttendanceModal
        .find()
        .populate("studentId", "name email")
        .populate("approvedBy", "name email")
        .sort({ date: -1 });
        
        return attendanceRecords;
    } catch (error) {
        throw error;
    }
};


export const findStudentAttendance = async (
    attendanceId: string
    ): Promise<IAttendance | null> => {
        try {
        const attendance = await AttendanceModal
        .findById(attendanceId)
        .populate("studentId", "name email")
        .populate("approvedBy", "name email");
        
        return attendance;
        } catch (error) {
        throw error;
        }
    };





export const getStudentAttendanceByStudentId = async (
    studentId: string
    ): Promise<IAttendance[]> => {
        try {
            const attendanceRecords = await AttendanceModal
            .find({ studentId: new mongoose.Types.ObjectId(studentId) })
            .sort({ date: -1 });
            return attendanceRecords;
            } catch (error) {
                throw error;
            }

    };


export const requestLeaveAttendance = async ({
    studentId,
    reason,
    date,
}: {
    studentId: string;
    reason: string;
    date: Date;
    
    }): Promise<IAttendance> => {
        try {
            const leaveRequest = new AttendanceModal({
            studentId: new mongoose.Types.ObjectId(studentId),
            reason,
            type: "leave_request",
            status: "pending",
            date,
            });
            
            await leaveRequest.save();
            
            return leaveRequest;
        } catch (error) {
            throw error;
        }
    };