import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/db";

export interface UserAttributes {
    id_user: number;
    name: string;
    email: string;
    password: string;
    rol: string;
    is_active: boolean;
}

export interface UserCreationAttributes extends Optional<UserAttributes,'id_user' | 'is_active'>{}

export class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes{
    public id_user!: number;
    public name!: string;
    public email: string;
    public password!: string;
    public rol!: string;
    public is_active!: boolean;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

User.init({
    id_user: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    rol: {
        type: DataTypes.ENUM('admin','analista'),
        allowNull: false
    },
    is_active: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    }
},{
    sequelize,
    modelName: 'User',
    tableName: 'users',
    timestamps: true
});

export default User;