import { AttendanceModal, IAttendance } from "@/models"
import mongoose from "mongoose";


export const getPendingAttendance = async (): Promise<IAttendance[]> => {
    try {
        const pendingRecords = await AttendanceModal
        .find({ status: "pending" })
        .populate("studentId", "name email")
        .sort({ date: -1 })
        return pendingRecords;
    } catch (error) {
        throw error;
    }
}

export const approveAttendance = async (
    attendanceId: string, 
    adminId: string
): Promise<IAttendance | null > => {
    try {
        const updatedAttendance = await AttendanceModal.findByIdAndUpdate(
            attendanceId,
            {
                status: "present",
                approvedBy: new mongoose.Types.ObjectId(adminId),
                approvedAt: new Date(),
            },
            { new: true} // return updated document
        ).populate("studentId", "name email");
        return updatedAttendance;
    } catch (error) {
        throw error;
    }
};


export const excusedAttendance = async (
    attendanceId: string,
    adminId: string
): Promise<IAttendance | null > => {
    try {
        const updatedAttendances = await AttendanceModal.findByIdAndUpdate(
            attendanceId,
            {
                status: "excused",
                approvedBy: new mongoose.Types.ObjectId(adminId),
                approvedAt: new Date(),
            },
            { new: true }
        ).populate("studentId", "name email");
        return updatedAttendances;
    }catch (error) {
        throw error;
    }
}

export const rejectAttendance = async (
    attendanceId: string,
    adminId: string
): Promise<IAttendance | null > => {
    try {
        const updatedAttendance = await AttendanceModal.findByIdAndUpdate(
            attendanceId,
            {
                status: "absent",
                approvedBy: new mongoose.Types.ObjectId(adminId),
                approvedAt: new Date(),
            },
            { new: true }
        ).populate("studentId", "name email");
        return updatedAttendance;
    } catch(error){
        throw error;
    }
}




































