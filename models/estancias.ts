import { DataTypes, Model, type Optional } from "sequelize";
import { conexion } from "../conexion.js";
import { Habitacion } from "./habitaciones.js";

interface EstanciaInsert extends Optional<EstanciaAttr, "id"> {}
interface EstanciaAttr {
    id: number;
    fecha_inicio: string;
    fecha_fin: string;
    id_habitacion?: number;
}

export class Estancia
    extends Model<EstanciaAttr, EstanciaInsert>
    implements EstanciaAttr
{
    declare id: number;
    declare fecha_inicio: string;
    declare fecha_fin: string;
    declare id_habitacion?: number;
}

Estancia.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        id_habitacion: {
            type: DataTypes.INTEGER,
            references: {
                model: Habitacion,
                key: "id"
            },
            onUpdate: "CASCADE",
            onDelete: "SET NULL"
        },
        fecha_inicio: {
            type: DataTypes.DATE,
            allowNull: false
        },
        fecha_fin: {
            type: DataTypes.DATE,
            allowNull: false
        }
    },
    {
        sequelize: conexion,
        tableName: "estancias",
    },
);
