import sequelize from "../config/db";
import Address from "./address.model";
import Customer from "./customer.model";
import Order from "./order.model";
import OrderDetail from "./orderDetail.model";
import Product from "./product.model";
import Stock from "./stock.model";
import Storehouse from "./storehouse.model";
import User from "./user.model";
import { associations } from "./associations";


associations();

const dbConnection = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection database stablished.');

        await sequelize.sync();
        console.log('Database syncronized.');
    } catch (error) {
        console.error('Error to connect database', error);
        process.exit(1);
    }
}


export {
    sequelize,
    Address,
    Customer,
    Order,
    OrderDetail,
    Product,
    Stock,
    Storehouse,
    User,
    dbConnection
}