import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/db";

export interface OrderAttributes {
    id_order: number,
    customer_id: number,
    address_id: number,
    storehouse_id: number,
    status: string,
    created_by: number
}

export interface OrderCreationAttributes extends Optional<OrderAttributes, 'id_order' | 'status'>{}

export class Order extends Model<OrderAttributes, OrderCreationAttributes> implements OrderAttributes{
    public id_order!: number;
    public customer_id!: number;
    public address_id!: number;
    public storehouse_id!: number;
    public status!: string;
    public created_by!: number;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

Order.init({
    id_order: {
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
    address_id: {
        type: DataTypes.INTEGER,
        references: {
            model: 'addresses',
            key: 'id_address'
        }
    },
    storehouse_id: {
        type: DataTypes.INTEGER,
        references: {
            model: 'storehouses',
            key: 'id_storehouse'
        }
    },
    created_by: {
        type: DataTypes.INTEGER,
        references: {
            model: 'users',
            key: 'id_user'
        }
    },
    status: {
        type: DataTypes.ENUM('pending', 'in transit', 'delivered'),
        allowNull: false,
        defaultValue: 'pending'
    }
}, {
    sequelize,
    modelName: 'Order',
    tableName: 'orders',
    timestamps: true
});

export default Order;