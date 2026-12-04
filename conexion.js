var Sequelize = require("sequelize").Sequelize;

var configuration = {
    host: "localhost",
    port: 3306,
};

var conexion = new Sequelize("app-motel-db", "root", "", {
    ...configuration,
    dialect: "mysql",
    logging: false,
});

async function iniciarConexion() {
    await conexion.sync({ force: false })
        .then(function () {
            console.log("✅ Conexion exitosa con la base de datos");
        })
        .catch(function (e) {
            console.log("Error en la conexion");
        });
}

module.exports = {
    conexion: conexion,
    iniciarConexion: iniciarConexion
};
