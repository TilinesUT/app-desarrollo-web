var sequelize = require("sequelize");
var conexion = require("../conexion").conexion;
var Estancia = require("./estancias").Estancia;

class Huesped extends sequelize.Model {}

Huesped.init(
    {
        id: {
            type: sequelize.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        id_estancia: {
            type: sequelize.DataTypes.INTEGER,
            references: {
                model: Estancia,
                key: "id",
            },
            onUpdate: "CASCADE",
            onDelete: "SET NULL",
        },
        nombre: {
            type: sequelize.DataTypes.STRING,
            allowNull: false,
        },
        edad: {
            type: sequelize.DataTypes.INTEGER,
            allowNull: false,
        },
        curp: {
            type: sequelize.DataTypes.STRING,
        },
        telefono: {
            type: sequelize.DataTypes.STRING,
        },
        ine: {
            type: sequelize.DataTypes.STRING,
        },
    },
    {
        sequelize: conexion,
        tableName: "huespedes",
    },
);

module.exports = {
    Huesped: Huesped
};
