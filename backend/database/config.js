import mysql from 'mysql2/promise'

// En ligne (Render) : une seule variable DATABASE_URL, la « Service URI » copiée depuis Aiven.
// En local (Docker) : les variables DB_HOST, DB_USER... du fichier .env.
export function optionsConnexion(url = process.env.DATABASE_URL) {
    if (url) {
        const uri = new URL(url)
        uri.search = ''   // retire "?ssl-mode=REQUIRED", que mysql2 ne comprend pas
        return {
            uri: uri.toString(),
            // Aiven impose une connexion chiffrée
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

