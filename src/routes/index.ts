import express, { Router } from "express";
import { studentRouter } from "./students";
import { attendanceRouter } from "./attendance";
import { adminRouter } from "./admin.routes"
import { authRoute } from "./auth"
import { userRoute } from "./user"

const routes: Router[] = [authRoute, userRoute, studentRouter, attendanceRouter, adminRouter];
const mainRouter = express();
mainRouter.use(routes);
export { mainRouter };
