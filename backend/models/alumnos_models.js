import { Schema, model } from "mongoose";

const Esqueleto_tabla = new Schema({

    nombre: String,
    matricula: Number,
    carrera: String,

    visionComputadora: {
        parcial1: Number,
        parcial2: Number
    },

    machineLearning: {
        parcial1: Number,
        parcial2: Number
    },

    ingles: {
        parcial1: Number,
        parcial2: Number
    },

    mineriaDatos: {
        parcial1: Number,
        parcial2: Number
    },

    proyectoIntegrador: {
        parcial1: Number,
        parcial2: Number
    },

    promedio: Number,
    media: Number,
    rango: String,
    status: Boolean

});

export const Tabla = model("Alumnos", Esqueleto_tabla);