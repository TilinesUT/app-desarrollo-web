import express from "express";

import estanciasRoutes from "./routes/estancias.js";
import huespedesRoutes from "./routes/huespedes.js";
import habitacionesRoutes from "./routes/habitaciones.js";
import { iniciarConexion } from "./conexion.js";

var app = express();
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

app.get("/", function (req, res) {
    res.redirect("/estancias");
});

app.use("/estancias", estanciasRoutes);
app.use("/huespedes", huespedesRoutes);
app.use("/habitaciones", habitacionesRoutes);

await iniciarConexion();
app.listen(3000, function () {
    console.log("✅ Servidor iniciado exitosamente");
});
