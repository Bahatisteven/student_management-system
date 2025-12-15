import { Request } from "express";

export interface StudentAttendanceInterface {
    id: number;
    studentId: string;
    status: "present" | "absent" | "excused" | "pending";
    type: "regular" | "leave request"
    reason: string;
    date: Date;
    approvedBy?: string;
    approvedAt?: Date;
}

export interface CreateStudentAttendance extends Request {
    body: Partial<StudentAttendanceInterface>
}

export interface GetStudentInterface extends Request {
    params: {
        studentId: string 
    }
}