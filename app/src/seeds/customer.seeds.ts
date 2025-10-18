import fs from "fs";
import path from "path";
import { parse } from "csv-parse/sync";
import { Customer } from "../models";
import { CustomerCreationAttributes } from "../models/customer.model";

export const seedCustomer = async () => {
    const filePath = path.join(__dirname, '../data/customers.csv');
    const fileData = fs.readFileSync(filePath, 'utf-8');
    const customers = parse<CustomerCreationAttributes>(fileData, { columns: true, skipEmptyLines: true });

    await Customer.bulkCreate(customers, {
        ignoreDuplicates: true
    });

    console.log('Customers inserted successfully.');
}