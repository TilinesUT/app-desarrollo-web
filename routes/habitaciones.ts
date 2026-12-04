import { Router } from "express";
import { Habitacion } from "../models/habitaciones.js";

var router = Router();

router.get("/", async function (req, res) {
    var habitaciones = await Habitacion.findAll();
    res.render("habitaciones", {
        valores: habitaciones,
    });
});

router.get("/crear", function (req, res) {
    res.render("formulario", {
        seleccion: "habitaciones",
        titulo: "Registrar habitacion",
        accion: "/habitaciones/crear",
        seccion: "habitaciones_opt",
        registro: null,
        huespedes: [],
        habitaciones: []
    });
});

router.post("/crear", async function (req, res) {
    await Habitacion.create({
        coste: req.body.coste,
    });

    res.redirect("/habitaciones");
});

router.get("/modificar/:id", async function (req, res) {
    var habitacion = await Habitacion.findByPk(req.params.id);

    if (!habitacion) {
        res.redirect("/habitaciones");
        return;
    }

    res.render("formulario", {
        seleccion: "habitaciones",
        titulo: "Modificar habitacion",
        accion: "/habitaciones/modificar/" + req.params.id,
        seccion: "habitaciones_opt",
        registro: habitacion,
        huespedes: [],
        habitaciones: []
    });
});

router.post("/modificar/:id", async function (req, res) {
    await Habitacion.update({
        coste: req.body.coste,
    }, {
        where: {
            id: req.params.id
        }
    });

    res.redirect("/habitaciones");
});

router.get("/eliminar/:id", async function (req, res) {
    var habitacion = await Habitacion.findByPk(req.params.id);

    if (!habitacion) {
        res.redirect("/habitaciones");
        return;
    }

    res.render("eliminar", {
        seleccion: "habitaciones",
        titulo: "Eliminar habitacion",
        accion: "/habitaciones/eliminar/" + req.params.id,
        detalle: "Habitacion #" + habitacion.id + " - Coste: $" + habitacion.coste
    });
});

router.post("/eliminar/:id", async function (req, res) {
    await Habitacion.destroy({
        where: {
            id: req.params.id
        }
    });

    res.redirect("/habitaciones");
});

export default router;
