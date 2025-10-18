import fs from "fs";
import path from "path";
import { parse } from "csv-parse/sync";
import { Address } from "../models";
import { AddressCreationAttributes } from "../models/address.model";

export const seedAddress = async () => {
    const filePath = path.join(__dirname, '../data/address.csv');
    const fileData = fs.readFileSync(filePath, 'utf-8');
    const Addresses = parse<AddressCreationAttributes>(fileData, { columns: true, skipEmptyLines: true });

    await Address.bulkCreate(Addresses, {
        ignoreDuplicates: true
    });

    console.log('Addresses inserted successfully.');
}