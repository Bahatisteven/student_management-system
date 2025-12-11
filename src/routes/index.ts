import express, { Router } from "express";
import { studentRouter } from "./students";
import { attendanceRouter } from "./attendance";

const routes: Router[] = [studentRouter, attendanceRouter];
const mainRouter = express();
mainRouter.use(routes);
export { mainRouter };
