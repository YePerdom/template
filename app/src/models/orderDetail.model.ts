import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/db";

export interface OrderDetailAttributes {
    id_detail: number;
    order_id: number;
    product_id: number;
    quantity: number;
    subtotal: number;
}

export interface OrderDetailCreationAttributes extends Optional<OrderDetailAttributes, 'id_detail'> { }

export class OrderDetail extends Model<OrderDetailAttributes, OrderDetailCreationAttributes> implements OrderDetailAttributes {
    public id_detail!: number;
    public order_id!: number;
    public product_id!: number;
    public quantity!: number;
    public subtotal!: number;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

OrderDetail.init({
    id_detail: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    order_id: {
        type: DataTypes.INTEGER,
        references: {
            model: 'orders',
            key: 'id_order'
        }
    },
    product_id: {
        type: DataTypes.INTEGER,
        references: {
            model: 'products',
            key: 'id_product'
        }
    },
    quantity: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    subtotal: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    }
}, {
    sequelize,
    modelName: 'OrderDetail',
    tableName: 'orderDetail',
    timestamps: true
});


export default OrderDetail;