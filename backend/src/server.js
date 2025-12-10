import dotenv from "dotenv";
import { createServer } from "http";
import { Server } from "socket.io";
import connectDB from "./config/db.js";
import app from "./app.js";
import documentSocket from "./sockets/documentSocket.js";

dotenv.config();

connectDB();

const server = createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

documentSocket(io);

server.listen(process.env.PORT, () =>
  console.log(`🚀 Server running on port ${process.env.PORT}`)
);
