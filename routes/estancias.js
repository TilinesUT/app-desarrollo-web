var router = require("express").Router();
var Estancia = require("../models/estancias").Estancia;
var Huesped = require("../models/huespedes").Huesped;
var Habitacion = require("../models/habitaciones").Habitacion;

router.get("/", async function (req, res) {
    var estancias = await Estancia.findAll();
    var huespedes = await Huesped.findAll();

    var valores = estancias.map(function (estancia) {
        var datos = JSON.parse(JSON.stringify(estancia));
        var asignados = huespedes.filter(function (huesped) {
            return huesped.id_estancia === estancia.id;
        });

        datos.fecha_inicio = new Date(datos.fecha_inicio).toISOString().slice(0, 16);
        datos.fecha_fin = new Date(datos.fecha_fin).toISOString().slice(0, 16);
        datos.huespedes = asignados.map(function (huesped) {
            return huesped.nombre;
        }).join(", ");

        return datos;
    });

    res.render("estancias", {
        valores: valores
    });
});

router.get("/crear", async function (req, res) {
    var huespedes = await Huesped.findAll();
    var habitaciones = await Habitacion.findAll();

    res.render("formulario", {
        seleccion: "estancias",
        titulo: "Registrar estancia",
        accion: "/estancias/crear",
        seccion: "estancias_opt",
        registro: null,
        huespedes: huespedes,
        habitaciones: habitaciones
    });
});

router.post("/crear", async function (req, res) {
    var estancia = await Estancia.create({
        fecha_inicio: req.body.fecha_inicio,
        fecha_fin: req.body.fecha_fin,
        id_habitacion: req.body.id_habitacion === "" ? null : req.body.id_habitacion
    });

    var huespedes = req.body.huespedes_ids;

    if (huespedes) {
        if (!Array.isArray(huespedes)) {
            huespedes = [huespedes];
        }

        await Huesped.update({
            id_estancia: estancia.id
        }, {
            where: {
                id: huespedes
            }
        });
    }

    res.redirect("/estancias");
});

router.get("/modificar/:id", async function (req, res) {
    var estancia = await Estancia.findByPk(req.params.id);

    if (!estancia) {
        res.redirect("/estancias");
        return;
    }

    var huespedes = await Huesped.findAll();
    var habitaciones = await Habitacion.findAll();
    var registro = JSON.parse(JSON.stringify(estancia));
    var idEstancia = estancia.id;
    var asignados = huespedes.filter(function (huesped) {
        return huesped.id_estancia === idEstancia;
    });

    registro.fecha_inicio = new Date(registro.fecha_inicio).toISOString().slice(0, 16);
    registro.fecha_fin = new Date(registro.fecha_fin).toISOString().slice(0, 16);
    registro.huespedes_ids = asignados.map(function (huesped) {
        return huesped.id;
    });

    res.render("formulario", {
        seleccion: "estancias",
        titulo: "Modificar estancia",
        accion: "/estancias/modificar/" + req.params.id,
        seccion: "estancias_opt",
        registro: registro,
        huespedes: huespedes,
        habitaciones: habitaciones
    });
});

router.post("/modificar/:id", async function (req, res) {
    await Estancia.update({
        fecha_inicio: req.body.fecha_inicio,
        fecha_fin: req.body.fecha_fin,
        id_habitacion: req.body.id_habitacion === "" ? null : req.body.id_habitacion
    }, {
        where: {
            id: req.params.id
        }
    });

    await Huesped.update({
        id_estancia: null
    }, {
        where: {
            id_estancia: Number(req.params.id)
        }
    });

    var huespedes = req.body.huespedes_ids;

    if (huespedes) {
        if (!Array.isArray(huespedes)) {
            huespedes = [huespedes];
        }

        await Huesped.update({
            id_estancia: Number(req.params.id)
        }, {
            where: {
                id: huespedes
            }
        });
    }

    res.redirect("/estancias");
});

router.get("/eliminar/:id", async function (req, res) {
    var estancia = await Estancia.findByPk(req.params.id);

    if (!estancia) {
        res.redirect("/estancias");
        return;
    }

    var fechaInicio = new Date(estancia.fecha_inicio).toISOString().slice(0, 16);
    var fechaFin = new Date(estancia.fecha_fin).toISOString().slice(0, 16);

    res.render("eliminar", {
        seleccion: "estancias",
        titulo: "Eliminar estancia",
        accion: "/estancias/eliminar/" + req.params.id,
        detalle: "Estancia #" + estancia.id + " - " + fechaInicio + " a " + fechaFin
    });
});

router.post("/eliminar/:id", async function (req, res) {
    await Huesped.update({
        id_estancia: null
    }, {
        where: {
            id_estancia: Number(req.params.id)
        }
    });

    await Estancia.destroy({
        where: {
            id: req.params.id
        }
    });

    res.redirect("/estancias");
});

module.exports = router;
