import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import gamesRouter from "./routes/games.js";
import reviewsRouter from "./routes/reviews.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/games", gamesRouter);
app.use("/api/reviews", reviewsRouter);

const port = process.env.PORT || 4000;
mongoose.connect(process.env.MONGO_URI)
  .then(()=> {
    console.log("MongoDB conectado");
    app.listen(port, ()=> console.log("Backend escuchando en", port));
  })
  .catch(err => {
    console.error("Error al conectar MongoDB:", err.message);
    process.exit(1);
  });
