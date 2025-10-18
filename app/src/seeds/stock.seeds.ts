import fs from "fs";
import path from "path";
import { parse } from "csv-parse/sync";
import { Stock } from "../models";
import { StockCreationAttributes } from "../models/stock.model";    

export const seedStock = async () => {
    const filePath = path.join(__dirname, '../data/stock.csv');
    const fileData = fs.readFileSync(filePath, 'utf-8');
    const stocks = parse<StockCreationAttributes>(fileData, { columns: true, skip_empty_lines: true });

    await Stock.bulkCreate(stocks, {
        ignoreDuplicates: true
    });

    console.log('Stocks inserted successfully.');
}