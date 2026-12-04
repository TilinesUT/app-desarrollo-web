import { Router } from "express";
import { Huesped } from "../models/huespedes.js";

var router = Router();

router.get("/", async function (req, res) {
    var huespedes = await Huesped.findAll();
    res.render("huespedes", {
        valores: huespedes
    });
});

router.get("/crear", function (req, res) {
    res.render("formulario", {
        seleccion: "huespedes",
        titulo: "Registrar huesped",
        accion: "/huespedes/crear",
        seccion: "huespedes_opt",
        registro: null,
        huespedes: [],
        habitaciones: []
    });
});

router.post("/crear", async function (req, res) {
    await Huesped.create({
        nombre: req.body.nombre,
        edad: req.body.edad,
        curp: req.body.curp,
        telefono: req.body.telefono,
        ine: req.body.ine
    });

    res.redirect("/huespedes");
});

router.get("/modificar/:id", async function (req, res) {
    var huesped = await Huesped.findByPk(req.params.id);

    if (!huesped) {
        res.redirect("/huespedes");
        return;
    }

    res.render("formulario", {
        seleccion: "huespedes",
        titulo: "Modificar huesped",
        accion: "/huespedes/modificar/" + req.params.id,
        seccion: "huespedes_opt",
        registro: huesped,
        huespedes: [],
        habitaciones: []
    });
});

router.post("/modificar/:id", async function (req, res) {
    await Huesped.update({
        nombre: req.body.nombre,
        edad: req.body.edad,
        curp: req.body.curp,
        telefono: req.body.telefono,
        ine: req.body.ine
    }, {
        where: {
            id: req.params.id
        }
    });

    res.redirect("/huespedes");
});

router.get("/eliminar/:id", async function (req, res) {
    var huesped = await Huesped.findByPk(req.params.id);

    if (!huesped) {
        res.redirect("/huespedes");
        return;
    }

    res.render("eliminar", {
        seleccion: "huespedes",
        titulo: "Eliminar huesped",
        accion: "/huespedes/eliminar/" + req.params.id,
        detalle: "Huesped #" + huesped.id + " - " + huesped.nombre
    });
});

router.post("/eliminar/:id", async function (req, res) {
    await Huesped.destroy({
        where: {
            id: req.params.id
        }
    });

    res.redirect("/huespedes");
});

export default router;
