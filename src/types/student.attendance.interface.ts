import { Request } from "express";

export interface StudentAttendanceInterface {
    id: number;
    studentId: string;
    status: "present" | "absent";
    reason: string;
    date: Date;
}

export interface CreateStudentAttendance extends Request {
    body: Partial<StudentAttendanceInterface>
}

export interface GetStudentInterface extends Request {
    params: {
        studentId: string 
    }
}