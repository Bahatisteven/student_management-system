import { number } from "joi";
import mongoose from "mongoose";
import schema, { Schema, Document } from "mongoose";

export interface IStudent extends Document {
    name: string,
    age: number,
    email?: string,
    isActive: boolean,
    createdAt: Date;
    updatedAt: Date;
}

const StudentSchema = new Schema<IStudent>(
    {
        name: {
            type: String,
            required: true,
        },
        age: {
            type: Number,
            required: true,
            min: 10,
            max: 100
        },
        email: {
            type: String,
            unique: true,
            sparse: true,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true 
    }
)

export const StudentModel = mongoose.model<IStudent>("Student", StudentSchema);