import { Sequelize } from "sequelize";

var configuration = {
    host: "localhost",
    port: 3306,
};

export const conexion = new Sequelize("app-motel-db", "root", "", {
    ...configuration,
    dialect: "mysql",
    logging: false,
});

export async function iniciarConexion() {
    await conexion.sync({ force: false })
        .then(() => console.log("✅ Conexion exitosa con la base de datos"))
        .catch(e => console.log("Error en la conexion"));
}
