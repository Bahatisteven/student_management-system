import * as zod from "zod";

export const CreateStudentValidationSchemaWithZod = zod.object({
  name: zod.string().min(2, "Name must be at least 2 characters"),
  age: zod.number().min(10, "Age must be at least 10").max(100, "Age cannot exceed 100"),
  email: zod.string().email("Invalid email format").optional(),
  isActive: zod.boolean().default(true),
});

export type ValidationSchemaWithZodType = zod.infer<
  typeof CreateStudentValidationSchemaWithZod
>;
