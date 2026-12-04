var express = require("express");
require("dotenv").config();

var estanciasRoutes = require("./routes/estancias");
var huespedesRoutes = require("./routes/huespedes");
var habitacionesRoutes = require("./routes/habitaciones");
var conexion = require("./conexion");

var app = express();
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

app.get("/", function (req, res) {
    res.redirect("/estancias");
});

app.use("/estancias", estanciasRoutes);
app.use("/huespedes", huespedesRoutes);
app.use("/habitaciones", habitacionesRoutes);

async function iniciar() {
    await conexion.iniciarConexion();
    var port = process.env.PORT || 3000;
    app.listen(port, function () {
        console.log("✅ Servidor iniciado exitosamente");
    });
}

iniciar();
