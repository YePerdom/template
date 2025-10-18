import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/db";

export interface AddressAttributes {
    id_address: number;
    customer_id: number;
    address: string;
    city: string;
    is_active: boolean;
}

export interface AddressCreationAttributes extends Optional<AddressAttributes, 'id_address' |'is_active'> { }

export class Address extends Model<AddressAttributes, AddressCreationAttributes> implements AddressAttributes {
    public id_address!: number;
    public customer_id!: number;
    public address!: string;
    public city!: string;
    public is_active!: boolean;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

Address.init({
    id_address: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    customer_id: {
        type: DataTypes.INTEGER,
        references: {
            model: 'customers',
            key: 'id_customer'
        }
    },
    address: {
        type: DataTypes.STRING,
        allowNull: false
    },
    city: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    is_active: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    }
}, {
    sequelize,
    modelName: 'Address',
    tableName: 'addresses',
    timestamps: true
});

export default Address;