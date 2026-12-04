var Sequelize = require("sequelize").Sequelize;

var configuration = {
    host: "gateway01.ap-northeast-1.prod.aws.tidbcloud.com",
    port: 4000,
};

var conexion = new Sequelize(
    "app-motel-db",
    process.env.DB_USER,
    process.env.DB_PASSWORD ?? "",
    {
        ...configuration,
        dialect: "mysql",
        logging: false,
        dialectOptions: {
            ssl: {
                minVersion: "TLSv1.2",
                rejectUnauthorized: true,
            },
        },
    },
);

async function iniciarConexion() {
    await conexion
        .sync({ force: false })
        .then(function () {
            console.log("✅ Conexion exitosa con la base de datos");
        })
        .catch(function (e) {
            console.log("Error en la conexion", e);
        });
}

module.exports = {
    conexion: conexion,
    iniciarConexion: iniciarConexion,
};
