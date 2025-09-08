import { DataSource } from 'typeorm';
import * as path from 'path';
import * as dotenv from 'dotenv';

dotenv.config();

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST || 'mysql',
  port: Number(process.env.DB_PORT) || 3306,
  username: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || 'aviafrid',
  database: process.env.DB_NAME || 'todo_app',
  entities: [path.join(__dirname, '**/*.entity{.ts,.js}')],
  migrations: ['migrations/*.ts'],
  synchronize: false,
});

  // migrations: [path.join(__dirname, 'migration/*.ts')],
