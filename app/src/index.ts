import app from "./server";
import { dbConnection } from "./models";

const PORT = process.env.APP_PORT;
const HOST = process.env.APP_HOST;

const start = async () => {
    try {
        await dbConnection();

        app.listen(PORT, () => {
            console.log(`Server listenig on ${HOST}${PORT}`);
            console.log(`Swagger UI available at: ${HOST}${PORT}/api-docs`);
        });
    } catch (error) {
        console.error('Failed to lunch server', error);
        process.exit(1);
    }
}

start();