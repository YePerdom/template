import fs from "fs";
import path from "path";
import { parse } from "csv-parse/sync";
import { User } from "../models";
import { UserCreationAttributes } from "../models/user.model";

export const seedUsers = async () => {
    const filePath = path.join(__dirname, '../data/users.csv');
    const fileData = fs.readFileSync(filePath, 'utf-8');
    const users = parse<UserCreationAttributes>(fileData, { columns: true, skip_empty_lines: true });

    await User.bulkCreate(users, {
        ignoreDuplicates: true
    });

    console.log('Users inserted successfully.');
}
