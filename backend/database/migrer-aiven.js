// Applique un script de migration sur la base en ligne (Aiven), sans rejouer tout database.sql.
// Utilisation : cd backend && npm run migrer-bdd
// puis colle la « Service URI » d'Aiven quand elle est demandée.
import fs from 'node:fs'
import readline from 'node:readline/promises'
import mysql from 'mysql2/promise'
import { optionsConnexion } from './config.js'

const fichier = new URL('./migrations/2026-12-05-proteger-historique-ventes.sql', import.meta.url)

// Règle actuelle de la clé étrangère product_commande -> product (CASCADE avant, RESTRICT après)
const sql_regle = `SELECT DELETE_RULE AS regle
                   FROM information_schema.REFERENTIAL_CONSTRAINTS
                   WHERE CONSTRAINT_SCHEMA = DATABASE()
                     AND CONSTRAINT_NAME = 'product_commande_ibfk_2'`

const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
const url = (await rl.question('Colle la Service URI Aiven (mysql://...) : ')).trim()
rl.close()

const connexion = await mysql.createConnection({ ...optionsConnexion(url), multipleStatements: true })
try {
    const [[avant]] = await connexion.query(sql_regle)
    console.log(`Règle actuelle : ON DELETE ${avant?.regle ?? 'introuvable'}`)

    if (avant?.regle === 'RESTRICT') {
        console.log('Migration déjà appliquée : rien à faire.')
    } else {
        await connexion.query(fs.readFileSync(fichier, 'utf8'))
        const [[apres]] = await connexion.query(sql_regle)
        console.log(`Migration appliquée : ON DELETE ${apres.regle}`)
    }
} finally {
    await connexion.end()
}
