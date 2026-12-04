import { DataTypes, Model, type Optional } from "sequelize";
import { conexion } from "../conexion.js";
import { Estancia } from "./estancias.js";

interface HuespedInsert extends Optional<HuespedAttr, "id"> {}
interface HuespedAttr {
    id: number;
    nombre: string;
    edad: number;
    curp?: string;
    telefono?: string;
    ine?: string;
    id_estancia?: number | null;
}

export class Huesped
    extends Model<HuespedAttr, HuespedInsert>
    implements HuespedAttr
{
    declare id: number;
    declare id_estancia?: number | null;
    declare edad: number;
    declare curp?: string;
    declare telefono?: string;
    declare ine?: string;
    declare nombre: string;
    declare proveedor: string;
    declare costo: number;
}

Huesped.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        id_estancia: {
            type: DataTypes.INTEGER,
            references: {
                model: Estancia,
                key: "id",
            },
            onUpdate: "CASCADE",
            onDelete: "SET NULL",
        },
        nombre: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        edad: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        curp: {
            type: DataTypes.STRING,
        },
        telefono: {
            type: DataTypes.STRING,
        },
        ine: {
            type: DataTypes.STRING,
        },
    },
    {
        sequelize: conexion,
        tableName: "huespedes",
    },
);
