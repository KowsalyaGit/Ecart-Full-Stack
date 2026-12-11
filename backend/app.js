import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import productRoutes from "./routes/products.js";
import orderRoutes from "./routes/order.js";
import authRoutes from "./routes/auth.js"
import connectDatabase from "./config/connectDatabase.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, "config/config.env") });

const app = express();

app.use(cors({
  origin: ['http://localhost:3000', 'https://ecommercelatest-tau.vercel.app'],
  credentials: true,
}));
app.use(express.json());

connectDatabase();

app.use("/api/v1", productRoutes);
app.use("/api/v1", orderRoutes);
app.use("/api/v1", authRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Ecart Backend API is running",
  });
});

app.listen(process.env.PORT, () => {
  console.log(
    `Server is running on port ${process.env.PORT} in ${process.env.NODE_ENV} mode`,
  );
});
