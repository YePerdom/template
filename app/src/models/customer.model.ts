import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/db";

export interface CustomerAttributes {
    id_customer: number;
    identification: string
    name: string;
    email: string;
    is_active: boolean;
}

export interface CustomerCreationAttributes extends Optional<CustomerAttributes, 'id_customer' | 'is_active'> { }

export class Customer extends Model<CustomerAttributes, CustomerCreationAttributes> implements CustomerAttributes {
    public id_customer!: number;
    public identification!: string;
    public name!: string;
    public email!: string;
    public is_active!: boolean;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

Customer.init({
    id_customer: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    identification: {
        type: DataTypes.STRING(20),
        unique: true,
        allowNull: false
    },
    name: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    email: {
        type: DataTypes.STRING(100),
        unique: true,
        allowNull: false
    },
    is_active: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    }
}, {
    sequelize,
    modelName: 'Customer',
    tableName: "customers",
    timestamps: true
});

export default Customer;