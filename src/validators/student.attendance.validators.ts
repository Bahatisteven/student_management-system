// write middleware which accepts validation schema and validation type ex: body  / query or params then return error respectively
// add users table in our json file which must have, id, name , email, password... then create CRUD operations
// NOTE: do research mongoose/create account.


import Joi from "joi";

export interface StudentSchemaInterface {      
    id: string;
    name: string;
    email: string;
    password: "string" | "number";
}

export const StudentSchema = Joi.object<StudentSchemaInterface>({
    name: Joi.string(). min(2).trim().required(),
    email: Joi.string ().min(2).required(),
    password: Joi.string()
    .min(4)
    .max(50)
    .pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$'))
    .message(
        "Your password doesn't meet strength requirements. Please try again!"
    )
}); 

export interface StudentParamsInter {
    studentId: number;
    attendanceId: number;
}

export const StudentParamsCheck = Joi.object<StudentParamsInter>({
    studentId: Joi.number()
    .positive()
    .integer()
    .required()
});   