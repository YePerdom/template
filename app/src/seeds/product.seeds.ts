import fs from "fs";
import path from "path";
import { parse } from "csv-parse/sync";
import { Product } from "../models";
import { ProductCreationAttributes } from "../models/product.model";

export const seedProduct = async () => {
    const filePath = path.join(__dirname, '../data/products.csv');
    const fileData = fs.readFileSync(filePath, 'utf-8');
    const Products = parse<ProductCreationAttributes>(fileData, { columns: true, skip_empty_lines: true });

    await Product.bulkCreate(Products, {
        ignoreDuplicates: true
    });

    console.log('Products inserted successfully.');
}