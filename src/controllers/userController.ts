import { CreateUsersInterface } from "../types";
import { hashPassword, ResponseService } from "../utils";
import { Request, Response } from "express";
import { UserService } from "../services";

const responseService = new ResponseService();
const userService = new UserService();
export class UserController {
  public async createUser(req: CreateUsersInterface, res: Response) {
    try {
      const { email, name, gender, isActive, password } = req.body;
      const userExist = await userService.userExists(email);
      if (userExist) {
        return responseService.response({
          res,
          message: "user Already Exists",
          statusCode: 400,
        });
      }
      const newUser = await userService.createUser({
        email,
        name,
        gender,
        isActive,
        password: hashPassword(password),
        role: "user",
      });

      return responseService.response({
        res,
        statusCode: 201,
        message: "User Created Successufly",
        success: true,
        data: newUser,
      });
    } catch (err) {
      const { message, stack } = err as Error;
      responseService.response({
        res,
        data: stack,
        message,
        statusCode: 500,
      });
    }
  }

  public async getAllUsers(req: Request, res: Response) {
    try {
      const users = await userService.getAllUsers();
      return responseService.response({
        res,
        message: "all Users",
        success: true,
        data: users,
      });
    } catch (error) {
      const { message, stack } = error as Error;
      responseService.response({
        res,
        data: stack,
        message,
        statusCode: 500,
      });
    }
  }
}
