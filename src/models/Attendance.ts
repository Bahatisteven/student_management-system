import mongoose, { Schema } from "mongoose";
import { tuple } from "zod";

export interface IAttendance extends Document {
    studentId: mongoose.Types.ObjectId;  
    status: "present" | "absent" | "pending" | "excused";
    type: "regular" | "leave request";
    reason?: string;
    date: Date;
    approvedBy?: mongoose.Types.ObjectId;  
    approvedAt?: Date;
    createdAt: Date;
    updatedAt: Date;
}

const AttendanceSchema = new Schema<IAttendance>(
    {
        studentId: {
            type: Schema.Types.ObjectId,
            ref: "Student",
            required: true
        },
        status: {
            type: String,
            enum: ["present", "absent", "pending", "excused"],
            required: true,
            default: "pending"
        },
        type: {
            type: String,
            enum: ["regular", "leave request"],
            required: true,
            default: "regular",
        },
        reason: {
            type: String,
            default: ""
        },
        date: {
            type: Date,
            required: true,
        },
        approvedBy: {
            type: Schema.Types.ObjectId,
            ref: "Users",
        },
        approvedAt: {
            type: Date,
        },
    },
    {
        timestamps: true
    }
);

AttendanceSchema.index({ studentId: 1, date: -1 });
AttendanceSchema.index({ status: 1 }); 

export const AttendanceModal = mongoose.model<IAttendance>("Attendance", AttendanceSchema);