import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/db";

export interface ProductAttributes {
    id_product: number;
    code: string;
    name: string;
    description: string;
    price: number;
    is_active: boolean;
}

export interface ProductCreationAttributes extends Optional<ProductAttributes, 'id_product' | 'is_active'> { }

export class Product extends Model<ProductAttributes, ProductCreationAttributes> implements ProductAttributes {
    public id_product!: number;
    public code!: string;
    public name!: string;
    public description!: string;
    public price!: number;
    public is_active: boolean;
    public readonly createdAt!: Date;
    public readonly updateAt!: Date;
}

Product.init({
    id_product: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    code: {
        type: DataTypes.STRING,
        allowNull: false
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.STRING,
        allowNull: false
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    is_active: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    }
}, {
    sequelize,
    modelName: 'Product',
    tableName: 'products',
    timestamps: true
});


export default Product;