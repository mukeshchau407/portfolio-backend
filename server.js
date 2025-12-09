import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRouter from "./routes/authRoute.js";
import adminSedder from "./seeders/adminSeeder.js";

dotenv.config();

const app = express();

const port = process.env.PORT || 3000;

await connectDB();

await adminSedder();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is running");
});
app.use("/api/admin", authRouter);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
