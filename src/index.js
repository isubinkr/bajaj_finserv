import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config({
  path: "./.env",
});

const app = express();

// CORS configuration
app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);

// config for data coming from json (form)
app.use(express.json({ limit: "16kb" }));
// config for data coming from url
app.use(express.urlencoded({ extended: true, limit: "16kb" }));

app.on("error", (error) => {
  // express app unable to connect
  console.log("ERR: ", error);
  throw error;
});
app.listen(process.env.PORT || 8000, () => {
  console.log(`Server is running at port: ${process.env.PORT}`);
});

// routes
import bfhlRouter from "./routes/bfhl.routes.js";

// routes declaration
app.use("", bfhlRouter);
