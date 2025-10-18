import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/db";

export interface StockAttributes {
    id_stock: number;
    storehouse_id: number;
    product_id: number;
    quantity: number;
}

export interface StockCreationAttributes extends Optional<StockAttributes, 'id_stock'>{};

export class Stock extends Model<StockAttributes, StockCreationAttributes> implements StockAttributes {
    public id_stock!: number;
    public storehouse_id!: number;
    public product_id!: number;
    public quantity!: number;
    public readonly createdAt!: Date;
    public readonly UpdatedAt!: Date;
}

Stock.init({
    id_stock: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    storehouse_id: {
        type: DataTypes.INTEGER,
        references: {
            model: 'storehouses',
            key: 'id_storehouse'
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
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    sequelize,
    modelName: 'Stock',
    tableName: 'stock',
    timestamps: true
});

export default Stock;