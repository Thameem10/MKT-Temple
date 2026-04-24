import express from "express";
import dotenv from "dotenv";
import adminRoutes from "@routes/admin";
import apiRoutes from "@/routes/api";
import path from "path";
import cors from "cors";

const app = express();
dotenv.config();
const port = process.env.PORT ?? 3000;

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173"
  })
);

app.use("/admin/api", adminRoutes);
app.use("/api", apiRoutes);

app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
