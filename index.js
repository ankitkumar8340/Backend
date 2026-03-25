
import express from "express";
import userRouter from "./routes/userRoute.js";
import dbConnect from "./config/userConfig.js";


const app = express();

const startServer = async() =>{
    await dbConnect();
    app.listen(8080, console.log("server started"));
}

startServer();

app.use(express.json());

app.use("/api", userRouter);

