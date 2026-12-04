import mysql from 'mysql2/promise'


export const db = mysql.createPool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    // Aiven (base en ligne) impose une connexion chiffrée : DB_SSL=true en production
    ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined
})

