import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import documents from "./Routes/documents.js";
import authenticate from "./Routes/authenticate.js";

const app = express();
dotenv.config();

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET"],
  })
);

app.use("/documents", authenticate, documents);

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Backend started on port ${PORT}`);
});
