import 'express-async-errors'; //Server ko break nahi kaarega, Server will be up and running.
import * as dotenv from 'dotenv'
dotenv.config()
import express from 'express';
const app = express();
import morgan from 'morgan'
import jobRouter from './routes/jobRouter.js'
import authRouter from './routes/authRouter.js'
import userRouter from './routes/userRouter.js'
import mongoose from "mongoose"
import cookieParser from "cookie-parser"
import {dirname} from "path"
import {fileURLToPath} from "url"
import path from 'path';
import cloudinary from "cloudinary";

const __dirname = dirname(fileURLToPath(import.meta.url))



// middleware
import errorHandlerMiddleware from './middleware/errorHandlerMiddleware.js';
import { authenticateUser } from './middleware/authMiddleware.js';

// import { validateTest } from './middleware/validationMiddleware.js';




const port = process.env.PORT || 5100;

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}
app.get('/', (req, res) => {
  res.json({ msg: 'Jobify API is running' });
});
app.use(express.json());

app.use(cookieParser());

app.get("/api/v1/test", (req, res) => {
  res.json({ msg: "test route" });
});


app.use('/api/v1/jobs',authenticateUser,jobRouter);
app.use('/api/v1/users',authenticateUser,userRouter);
app.use("/api/v1/auth",authRouter);

app.get("*", (req, res) => {
  res.sendFile(path.resolve(__dirname, "./client/dist", "index.html"));
});



// 404 error not found handler

app.all(/.*/,(req, res) => {
  res.status(404).json({ msg: "not found" });
});


// error route handler

app.use(errorHandlerMiddleware);


try {

  await mongoose.connect(process.env.MONGO_URL);

  app.listen(port,()=>{
    console.log(`The server is running on port ${port}.`)
  })

} catch (error) {
  console.error(error);
  process.exit(1);
}




