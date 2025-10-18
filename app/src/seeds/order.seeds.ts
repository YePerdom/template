import fs from "fs";
import path from "path";
import { parse } from "csv-parse/sync";
import { Order } from "../models";
import { OrderCreationAttributes } from "../models/order.model";

export const seedOrder = async () => {
    const filePath = path.join(__dirname, '../data/orders.csv');
    const fileData = fs.readFileSync(filePath, 'utf-8');
    const orders = parse<OrderCreationAttributes>(fileData, { columns: true, skipEmptyLines: true });

    await Order.bulkCreate(orders, {
        ignoreDuplicates: true
    });

    console.log('Orders inserted successfully.');
}