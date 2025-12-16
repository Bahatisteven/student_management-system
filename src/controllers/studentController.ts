import { Request, Response } from "express";
import { ResponseService } from "@/utils";
import {
  createStudent,
  getAllStudents,
  findStudentById,
  updateStudent,
  deleteStudent,
  studentExists,
} from "@/services/students.service";
import * as zod from "zod";
import { CreateStudentValidationSchemaWithZod } from "@/schemas";

const response = new ResponseService();

export const createStudentController = async (req: Request, res: Response) => {
  try {
    const validatedData = CreateStudentValidationSchemaWithZod.parse(req.body);
    if (validatedData.email) {
      const exists = await studentExists(validatedData.email);
      if (exists) {
        return response.response({
          res,
          statusCode: 409,
          message: "Student with this email already exists",
        });
      }
    }

    const student = await createStudent({
      name: validatedData.name,
      age: validatedData.age,
      email: validatedData.email,
      isActive: validatedData.isActive,
    });

    response.response({
      res,
      data: student,
      success: true,
      statusCode: 201,
      message: "Student created successfully",
    });
  } catch (error) {
    if (error instanceof zod.ZodError) {
      return response.response({
        res,
        statusCode: 400,
        message: "Validation failed",
        error: error.issues,
      });
    }

    const { message, stack } = error as Error;
    response.response({
      res,
      statusCode: 500,
      message: message || "Failed to create student",
      error: stack,
    });
  }
};




export const getAllStudentsController = async (req: Request, res: Response) => {
  try {
    const students = await getAllStudents();

    response.response({
      res,
      data: students,
      success: true,
      statusCode: 200,
      message: "Students fetched successfully",
    });
  } catch (error) {
    const { message, stack } = error as Error;
    response.response({
      res,
      statusCode: 500,
      message: message || "Failed to fetch students",
      error: stack,
    });
  }
};


export const getStudentController = async (req: Request, res: Response) => {
  try {
    const { studentId } = req.params;

    const student = await findStudentById(studentId);

    if (!student) {
      return response.response({
        res,
        statusCode: 404,
        message: "Student not found",
      });
    }

    response.response({
      res,
      data: student,
      success: true,
      statusCode: 200,
      message: "Student fetched successfully",
    });
  } catch (error) {
    const { message, stack } = error as Error;
    response.response({
      res,
      statusCode: 500,
      message: message || "Failed to fetch student",
      error: stack,
    });
  }
};




export const updateStudentController = async (req: Request, res: Response) => {
  try {
    const { studentId } = req.params;
    const updates = req.body;

    const updatedStudent = await updateStudent(studentId, updates);

    if (!updatedStudent) {
      return response.response({
        res,
        statusCode: 404,
        message: "Student not found",
      });
    }

    response.response({
      res,
      data: updatedStudent,
      success: true,
      statusCode: 200,
      message: "Student updated successfully",
    });
  } catch (error) {
    const { message, stack } = error as Error;
    response.response({
      res,
      statusCode: 500,
      message: message || "Failed to update student",
      error: stack,
    });
  }
};



export const deleteStudentController = async (req: Request, res: Response) => {
  try {
    const { studentId } = req.params;
    const deletedStudent = await deleteStudent(studentId);

    if (!deletedStudent) {
      return response.response({
        res,
        statusCode: 404,
        message: "Student not found",
      });
    }

    response.response({
      res,
      data: deletedStudent,
      success: true,
      statusCode: 200,
      message: "Student deleted successfully",
    });
  } catch (error) {
    const { message, stack } = error as Error;
    response.response({
      res,
      statusCode: 500,
      message: message || "Failed to delete student",
      error: stack,
    });
  }
};