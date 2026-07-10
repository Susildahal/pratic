import express from "express";
import connectDB from "./config/database.js";
import userrouter from "./routes/usersRoutes.js";
import dotenv from "dotenv"
dotenv.config();
const PORT = 5000
const app = express();
app.use(express.json());
app.use("/users", userrouter);  

connectDB();
app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});