import mysql, { RowDataPacket } from 'mysql2/promise';
import fs from 'fs';

let connection: mysql.Connection | null = null;

async function createDatabaseConnection() {
  connection = await mysql.createConnection({
    host: process.env.DB_URL?.toString() || '127.0.0.1',
    user: process.env.DB_USER!.toString(),
    password: process.env.DB_PASSWORD!.toString(),
    port: parseInt(process.env.DB_PORT?.toString() || '3306'),
    database: 'puppypoints',
    charset: 'utf8mb4',
    stringifyObjects: true,
    enableKeepAlive: true,
    keepAliveInitialDelay: 3000,
    maxIdle: 0,
    idleTimeout: 5 * 60 * 1000,
  });

  await connection.connect();

  console.log('Connected to the mysql database');
  await query('SET GLOBAL MAX_EXECUTION_TIME = 30000;');
  await query('create database if not exists `puppypoints`;');

  if (fs.existsSync('database')) {
    const dir = await fs.promises.readdir('database');
    for (let i = 0; i < dir.length; i++) {
      const d = dir[i];
      const q = (await fs.promises.readFile(`database/${d}`)).toString();
      await query(q);
    }
  }
}

async function query(query: string, values: any = []) {
  if (!connection) throw new Error('Invalid database connection');
  query = query.trim();
  if (!query.length) return null;

  try {
    return (await connection.query<RowDataPacket[]>(query, values))[0];
  } catch (e) {
    console.error(e);
    return null;
  }
}

export {
  connection,
  query,
  createDatabaseConnection,
};