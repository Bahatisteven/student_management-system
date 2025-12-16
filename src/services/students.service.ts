import { StudentModel, IStudent } from "@/models";
import mongoose from "mongoose";

export const createStudent = async ({
  name,
  age,
  email,
  isActive = true,
}: {
  name: string;
  age: number;
  email?: string;
  isActive?: boolean;
}): Promise<IStudent> => {
  try {
    const newStudent = new StudentModel({
      name,
      age,
      email,
      isActive,
    });

    await newStudent.save();
    return newStudent;
  } catch (error) {
    throw error;
  }
};

export const getAllStudents = async (): Promise<IStudent[]> => {
  try {
    const students = await StudentModel.find({ isActive: true }).sort({ createdAt: -1 });
    return students;
  } catch (error) {
    throw error;
  }
};

export const findStudentById = async (studentId: string): Promise<IStudent | null> => {
  try {
    if (!mongoose.Types.ObjectId.isValid(studentId)) {
      return null;
    }

    const student = await StudentModel.findById(studentId);
    return student;
  } catch (error) {
    throw error;
  }
};

export const updateStudent = async (
  studentId: string,
  updates: Partial<IStudent>
): Promise<IStudent | null> => {
  try {
    const updatedStudent = await StudentModel.findByIdAndUpdate(
      studentId,
      { $set: updates },
      { new: true, runValidators: true }
    );
    return updatedStudent;
  } catch (error) {
    throw error;
  }
};

export const deleteStudent = async (studentId: string): Promise<IStudent | null> => {
  try {
    const deletedStudent = await StudentModel.findByIdAndUpdate(
      studentId,
      { isActive: false },
      { new: true }
    );
    return deletedStudent;
  } catch (error) {
    throw error;
  }
};

export const studentExists = async (email: string): Promise<boolean> => {
  try {
    const exists = await StudentModel.exists({ email });
    return !!exists;
  } catch (error) {
    throw error;
  }
};