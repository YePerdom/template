import fs from "fs";
import path from "path";
import { parse } from "csv-parse/sync";
import { OrderDetail } from "../models";
import { OrderDetailCreationAttributes } from "../models/orderDetail.model";

export const seedOrderDetail = async () => {
    const filePath = path.join(__dirname, '../data/orderDetail.csv');
    const fileData = fs.readFileSync(filePath, 'utf-8');
    const orderDetails = parse<OrderDetailCreationAttributes>(fileData, { columns: true, skipEmptyLines: true });

    await OrderDetail.bulkCreate(orderDetails, {
        ignoreDuplicates: true
    });

    console.log('OrderDetails inserted successfully.');
}