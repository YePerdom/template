import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/db";

export interface StorehouseAttributes {
    id_storehouse: number;
    name: string;
    address: string;
    is_active: boolean;
}

export interface StorehouseCreationAttributes extends Optional<StorehouseAttributes, 'id_storehouse' | 'is_active'> { }

export class Storehouse extends Model<StorehouseAttributes, StorehouseCreationAttributes> implements StorehouseAttributes {
    public id_storehouse!: number;
    public name!: string;
    public address!: string;
    public is_active!: boolean;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

Storehouse.init({
    id_storehouse: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    address: {
        type: DataTypes.STRING,
        allowNull: false
    },
    is_active: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    }
}, {
    sequelize,
    modelName: 'Storehouse',
    tableName: 'storehouses',
    timestamps: true
});

export default Storehouse;