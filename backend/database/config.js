import mysql from 'mysql2/promise'

export function optionsConnexion(url = process.env.DATABASE_URL) {
    if (url) {
        const uri = new URL(url)
        uri.search = ''
        return {
            uri: uri.toString(),
            ssl: { rejectUnauthorized: false }
        }
    }
    return {
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT) || 3306
    }
}

export const db = mysql.createPool(optionsConnexion())

