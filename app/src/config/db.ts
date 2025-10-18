import { Sequelize } from 'sequelize';
import 'dotenv/config';

const { POSTGRES_DB, POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_HOST, POSTGRES_PORT} = process.env;

const sequelize = new Sequelize(
  POSTGRES_DB as string,
  POSTGRES_USER as string,
  POSTGRES_PASSWORD,
  {
    host: POSTGRES_HOST,
    port: parseInt(POSTGRES_PORT!, 10),
    dialect: "postgres",
    logging: false,
  }
);

export default sequelize;