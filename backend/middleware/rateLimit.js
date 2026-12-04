import { rateLimit } from 'express-rate-limit'

const creerLimiteur = ({ windowMs, limit, message, skipSuccessfulRequests = false }) =>
    rateLimit({
        windowMs,
        limit,
        skipSuccessfulRequests,
        standardHeaders: 'draft-7',
        legacyHeaders: false,
        handler: (req, res, next, options) =>
            res.status(options.statusCode).json({ message })
    })

export const limiteGlobale = creerLimiteur({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    message: 'trop de requêtes, réessayez dans quelques minutes'
})

export const limiteLogin = creerLimiteur({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    skipSuccessfulRequests: true,
    message: 'trop de tentatives de connexion, réessayez dans 15 minutes'
})

export const limiteInscription = creerLimiteur({
    windowMs: 60 * 60 * 1000,
    limit: 5,
    message: "trop d'inscriptions depuis cette adresse, réessayez plus tard"
})
