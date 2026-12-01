import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/database";
import movieRoutes from "./routes/movieRoutes";
import {
  requestLogger,
  notFoundHandler,
  errorHandler,
} from "./middlewares/errorHandler";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares iniciales
app.use(express.json());
app.use(requestLogger);

// Rutas
app.use("/api/movies", movieRoutes);

// Middlewares finales (siempre después de las rutas)
app.use(notFoundHandler);
app.use(errorHandler);

const startServer = async (): Promise<void> => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer();
