var sequelize = require("sequelize");
var conexion = require("../conexion").conexion;

class Habitacion extends sequelize.Model {}

Habitacion.init(
    {
        id: {
            type: sequelize.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        coste: {
            type: sequelize.DataTypes.DECIMAL,
            allowNull: false,
        },
    },
    {
        sequelize: conexion,
        tableName: "habitaciones",
    },
);

module.exports = {
    Habitacion: Habitacion
};
