import { dbConnection } from "../models";
import { seedUsers } from "./user.seeds";
import { seedAddress } from "./address.seeds";
import { seedCustomer } from "./customer.seeds";
import { seedOrder } from "./order.seeds";
import { seedOrderDetail } from "./orderDetail.seeds";
import { seedProduct } from "./product.seeds";
import { seedStock } from "./stock.seeds";
import { seedStorehouse } from "./storehouse.seeds";

const runSeeds = async () => {
    try {
        console.log('Starting the seed process...');

        await dbConnection();
        await seedUsers();
        await seedCustomer();
        await seedAddress();
        await seedStorehouse();
        await seedProduct();
        await seedStock();
        await seedOrder();
        await seedOrderDetail();

        console.log('All seeds executed successfully');
        process.exit(0);
    } catch (error) {
        console.error('Error executing seeds:', error);
        process.exit(1)
    }
}

runSeeds();