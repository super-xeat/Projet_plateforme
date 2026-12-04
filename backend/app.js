
import 'dotenv/config'

import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser';

import { db } from './database/config.js'
import routeUser from './routes/userRoute.js'
import routeAdmin from './routes/adminRoute.js'
import routeProduct from './routes/productRoute.js'
import panierRoute from './routes/panierRoute.js';
import commandeRoute from './routes/commande.js';
import { Authentificate } from './middleware/verif_token.js';
import { limiteGlobale } from './middleware/rateLimit.js';

const app = express()
// En ligne, l'API est derrière des proxys (Vercel, Render) : nécessaire pour que
// le rate limiting voie la vraie IP du visiteur
app.set('trust proxy', 1)
app.use(cors({
    origin: process.env.FRONT_URL || 'http://localhost:5173',
    credentials: true
}))
app.use(express.json())
app.use('/api', limiteGlobale)
app.use(cookieParser())


app.use('/api/user', routeUser)
app.use('/api/admin', routeAdmin)
app.use('/api/product', routeProduct)
app.use('/api/panier', panierRoute)
app.use('/api/commande', commandeRoute)

app.get('/api/me', Authentificate, function Persistance(req, res) {
    console.log('user app :', req.user)

    return res.status(200).json({
        'user': req.user
    })
})


const PORT = process.env.PORT || 8000

app.listen(PORT, ()=> {
    console.log(`serveur running sur le port ${PORT}`)
})