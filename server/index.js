import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import helmet from 'helmet';
import connectDB from './config/connectDb.js';
import router from './routes/index.js';

const app = express();
const PORT = process.env.PORT || 8080; 


app.use(cors({ 
    origin: true, 
    credentials: true 
}));

app.use(express.json());
app.use(cookieParser());


app.use(morgan('dev')); 

app.use(helmet({
  crossOriginResourcePolicy: false
}));

app.get("/", (req, res) => {
  res.json({
    message: "Server is running on port " + PORT
  });
});

app.use("/api/v1", router);



connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server is running on port", PORT);
  });
}).catch((err) => {
  console.error("Failed to connect to DB:", err);
});