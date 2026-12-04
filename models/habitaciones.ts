import { DataTypes, Model, type Optional } from "sequelize";
import { conexion } from "../conexion.js";

interface HabitacionInsert extends Optional<HabitacionAttr, "id"> {}
interface HabitacionAttr {
    id: number;
    coste: number;
}

export class Habitacion
    extends Model<HabitacionAttr, HabitacionInsert>
    implements HabitacionAttr
{
    declare id: number;
    declare coste: number;
}

Habitacion.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        coste: {
            type: DataTypes.DECIMAL,
            allowNull: false,
        },
    },
    {
        sequelize: conexion,
        tableName: "habitaciones",
    },
);
