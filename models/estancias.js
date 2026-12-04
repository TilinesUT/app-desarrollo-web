var sequelize = require("sequelize");
var conexion = require("../conexion").conexion;
var Habitacion = require("./habitaciones").Habitacion;

class Estancia extends sequelize.Model {}

Estancia.init(
    {
        id: {
            type: sequelize.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        id_habitacion: {
            type: sequelize.DataTypes.INTEGER,
            references: {
                model: Habitacion,
                key: "id"
            },
            onUpdate: "CASCADE",
            onDelete: "SET NULL"
        },
        fecha_inicio: {
            type: sequelize.DataTypes.DATE,
            allowNull: false
        },
        fecha_fin: {
            type: sequelize.DataTypes.DATE,
            allowNull: false
        }
    },
    {
        sequelize: conexion,
        tableName: "estancias",
    },
);

module.exports = {
    Estancia: Estancia
};
