import fs from "fs";
import path from "path";
import { parse } from "csv-parse/sync";
import { Storehouse } from "../models";
import { StorehouseCreationAttributes } from "../models/storehouse.model";

export const seedStorehouse = async () => {
    const filePath = path.join(__dirname, '../data/storehouses.csv');
    const fileData = fs.readFileSync(filePath, 'utf-8');
    const storehouses = parse<StorehouseCreationAttributes>(fileData, { columns: true, skip_empty_lines: true });

    await Storehouse.bulkCreate(storehouses, {
        ignoreDuplicates: true
    });

    console.log('Storehouses inserted successfully.');
}