import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import connectDB from "./config/dbConfig";
import routes from "./routes";

dotenv.config();

const app = express();
const PORT: number = Number(process.env.PORT) || 4001;
const HOST: string = process.env.HOST || "0.0.0.0";
app.use(
  cors({
    origin: process.env.FRONTEND_ORIGINS?.split(",") || [
      "http://localhost:3000",
    ],
    credentials: true,
  })
);
app.use(express.json());

connectDB();

app.use("/api", routes);
const server = http.createServer(app);

server.listen(PORT, HOST, () => {
  console.log(`Server is running at http://${HOST}:${PORT}`);
});
