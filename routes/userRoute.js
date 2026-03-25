

import { addUser, showUser } from "../controllers/userController.js";
import express from "express";

const userRouter = express.Router();

userRouter.get("/showuser", showUser);
userRouter.post("/adduser", addUser);

export default userRouter;












