import { Request, Response, NextFunction } from "express";
import { database, writeFile } from "@/models";
import { StudentAttendanceInterface } from "@/types";
import { isAdmin } from "@/middlewares/authMiddleware";

export const getPendingAttendance = (): StudentAttendanceInterface[] => {
    const attendanceTable = JSON.parse(database());

    const attendanceRecords = attendanceTable.student as StudentAttendanceInterface[];
    
    const pendingRecord = attendanceRecords.filter (
        (record) => record.status === 'pending'
    );

    return pendingRecord;
}

export const approveAttendance = (
    attendanceId: string,
    adminId: string,
): StudentAttendanceInterface[] | null => {
    const attendanceTable = JSON.parse(database());
    const attendanceRecords = attendanceTable.student as StudentAttendanceInterface[];

    const attendanceIndex = attendanceRecords.findIndex(
        (record) => record.id === attendanceId
    );

    if(attendanceIndex === -1) {
        return null;
    }

    attendanceRecords[attendanceIndex].status = 'present';
    attendanceRecords[attendanceIndex].approvedBy = adminId;
    attendanceRecords[attendanceIndex].approvedAt = new Date();

     // write back to database
    attendanceTable.student = attendanceRecords;
    writeFile(attendanceTable)

    return attendanceRecords[attendanceIndex]
}