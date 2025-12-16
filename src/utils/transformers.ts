import { IAttendance } from "@/models";
import { StudentAttendanceInterface } from "@/types";

export const transformAttendanceToInterface = (record: IAttendance): StudentAttendanceInterface => ({
    id: record._id.toString(),
    studentId: record.studentId.toString(),
    status: record.status,
    type: record.type,
    reason: record.reason || "",
    date: record.date,
    approvedBy: record.approvedBy?.toString(),
    approvedAt: record.approvedAt
});
