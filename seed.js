import mongoose from "mongoose";
import dotenv from "dotenv";
import Game from "./models/Game.js";
dotenv.config();
const data = [
  { titulo: "Fireboy & Watergirl", genero: "Puzzle / Cooperativo", personalidad: "Creativo", portada: "https://i.imgur.com/kN0y4y8.png", url: "https://poki.com/en/g/fireboy-and-watergirl", horas: 0, puntuacion: 0 },
  { titulo: "Slope", genero: "Arcade / Reflejos", personalidad: "Competitivo", portada: "https://i.imgur.com/QkQzE3t.png", url: "https://poki.com/en/g/slope", horas: 0, puntuacion: 0 },
  { titulo: "Subway Surfers", genero: "Arcade / Runner", personalidad: "Explorador", portada: "https://i.imgur.com/bzVtzM2.png", url: "https://poki.com/en/g/subway-surfers", horas: 0, puntuacion: 0 },
  { titulo: "Temple Run 2", genero: "Runner", personalidad: "Explorador", portada: "https://i.imgur.com/eV2kQou.png", url: "https://poki.com/en/g/temple-run-2", horas: 0, puntuacion: 0 },
  { titulo: "Moto X3M", genero: "Carreras / Acrobacias", personalidad: "Competitivo", portada: "https://i.imgur.com/aOFVx2L.png", url: "https://poki.com/en/g/moto-x3m", horas: 0, puntuacion: 0 },
  { titulo: "Vex 7", genero: "Plataformas", personalidad: "Hardcore", portada: "https://i.imgur.com/dGnyE8z.png", url: "https://poki.com/en/g/vex-7", horas: 0, puntuacion: 0 },
  { titulo: "Basketball Stars", genero: "Deportes", personalidad: "Social", portada: "https://i.imgur.com/ZscjlAq.png", url: "https://poki.com/en/g/basketball-stars", horas: 0, puntuacion: 0 },
  { titulo: "Stickman Hook", genero: "Arcade", personalidad: "Relajado", portada: "https://i.imgur.com/2C51pPj.png", url: "https://poki.com/en/g/stickman-hook", horas: 0, puntuacion: 0 },
  { titulo: "Getting Over It", genero: "Plataformas Difíciles", personalidad: "Hardcore", portada: "https://i.imgur.com/lpV5zGZ.png", url: "https://poki.com/en/g/getting-over-it", horas: 0, puntuacion: 0 },
  { titulo: "2048", genero: "Lógica", personalidad: "Estratega", portada: "https://i.imgur.com/0lTe57o.png", url: "https://poki.com/en/g/2048", horas: 0, puntuacion: 0 }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Game.deleteMany({});
    await Game.insertMany(data);
    console.log("Seed completado");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}
seed();
