import { database, writeFile } from "@/database";
import { StudentAttendanceInterface } from "@/types";


export const createStudentAttendance = ({ studentId, reason, status, date }: {
    studentId: string;
    reason: string;
    status: "present" | "absent";
    date: Date;
}): StudentAttendanceInterface => {
    const attendanceTable = JSON.parse(database());

    const newId = (attendanceTable.student.length + 1).toString();
    
    const newAttendance: StudentAttendanceInterface = {
        id: newId,
        studentId,
        reason,
        status,
        date,
    };

    attendanceTable.student.push(newAttendance);
    writeFile(attendanceTable);
    
    return newAttendance;
};

export const getAllStudentAttendance = (): StudentAttendanceInterface[] => {
    const attendanceTable = JSON.parse(database());
    return attendanceTable.student as StudentAttendanceInterface[];
};

export const findStudentAttendance = (attendanceId: string | number): StudentAttendanceInterface | null => {
    const attendanceTable = JSON.parse(database());
    const attendanceRecords = attendanceTable.student as StudentAttendanceInterface[];
    
    const attendance = attendanceRecords.find((record) => record.id === attendanceId);
    return attendance || null;
};

export const getStudentAttendanceByStudentId = (studentId: string): StudentAttendanceInterface[] => {
    const attendanceTable = JSON.parse(database());
    const attendanceRecords = attendanceTable.student as StudentAttendanceInterface[];
    
    return attendanceRecords.filter((record) => record.studentId === studentId);
};


