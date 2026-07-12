import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { test } from "./backend/controllers/alumnos_controllers.js";

dotenv.config();

mongoose.connect(process.env.url_bd)
.then(() => console.log("La conexión funciona"))
.catch((error) => console.log(error));

const app = express();

app.use(cors());
app.use(express.json());

app.listen(4000, () => {
    console.log("Servidor funcionando en el puerto 4000");
});

test();