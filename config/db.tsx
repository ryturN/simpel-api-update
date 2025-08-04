import { Sequelize } from 'sequelize';
require('dotenv').config();

export const databaseConfig = new Sequelize({
    dialect: 'postgres',
    schema: process.env.DB_SCHEMA || 'ima',
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 5432,
    database: process.env.DB_NAME || 'pudatin-kemendag',
    username: process.env.DB_USERNAME || 'admin',
    password: process.env.DB_PASSWORD || 'admin',
    logging: false,
    pool : {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
})

