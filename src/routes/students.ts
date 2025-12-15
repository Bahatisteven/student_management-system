import express, { Router } from "express";
import { validateMiddleware } from '@/middlewares'
import { StudentParamsCheck, StudentSchema } from "@/validators";
import { createStudent, getAllStudents, getStudent } from "@/controllers";

const studentRouter: Router = express().router;

studentRouter.post("/students", validateMiddleware({ body: StudentSchema}), createStudent);

studentRouter.get("/students", getAllStudents);
studentRouter.get("/students/:studentId", validateMiddleware({ params: StudentParamsCheck}), getStudent);

export { studentRouter };
