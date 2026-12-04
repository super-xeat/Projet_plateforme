// Importe database.sql dans la base en ligne (Aiven).
// Utilisation : cd backend && npm run importer-bdd
// puis colle la « Service URI » d'Aiven quand elle est demandée.
import fs from 'node:fs'
import readline from 'node:readline/promises'
import mysql from 'mysql2/promise'
import { optionsConnexion } from './config.js'

const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
const url = (await rl.question('Colle la Service URI Aiven (mysql://...) : ')).trim()
rl.close()

const sql = fs.readFileSync(new URL('../../database.sql', import.meta.url), 'utf8')

const connexion = await mysql.createConnection({ ...optionsConnexion(url), multipleStatements: true })
try {
    console.log('Import en cours...')
    await connexion.query(sql)
    const [tables] = await connexion.query('SHOW TABLES')
    console.log(`Import terminé : ${tables.length} tables`)
    console.log(tables.map((t) => Object.values(t)[0]).join(', '))
} finally {
    await connexion.end()
}
