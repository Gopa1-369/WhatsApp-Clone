import cookieParser from "cookie-parser";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/dbConnect.js";

dotenv.config();
import bodyParser from "body-parser";
import authRoute from "./routes/authRoute.js";
import chatRoute from "./routes/chatRoute.js";
import statusRoute from "./routes/statusRoute.js";

import initializeSocket from "./services/socketService.js";
import http from "http";

const port = process.env.PORT;

const app = express();

//cors
const corsOption = {
  origin: process.env.FRONTEND_URL,
  credentials: true,
};
app.use(cors(corsOption));

// middleware
app.use(express.json()); //parse body data
app.use(cookieParser()); // parse token on every request
app.use(bodyParser.urlencoded({ extended: true }));

connectDB();

const server = http.createServer(app);
const io = initializeSocket(server);

app.use((req, res, next) => {
  (req.io = io), (req.socketUserMap = io.socketUserMap);
  next();
});

// routes
app.use("/api/auth", authRoute);
app.use("/api/chat", chatRoute);
app.use("/api/status", statusRoute);

server.listen(port, () => {
  console.log(`server running on this port ${port}`);
});
