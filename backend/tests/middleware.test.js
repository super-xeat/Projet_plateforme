import jwt from 'jsonwebtoken'
import { Authentificate, Autorisation } from '../middleware/verif_token.js'

process.env.SECRET_KEY = 'cle_de_test'

const fausseReponse = () => {
    const res = {}
    res.status = jest.fn().mockReturnValue(res)
    res.json = jest.fn().mockReturnValue(res)
    return res
}

describe('Authentificate', () => {
    test('refuse sans cookie : 401', async () => {
        const req = { cookies: {} }
        const res = fausseReponse()
        const next = jest.fn()

        await Authentificate(req, res, next)

        expect(res.status).toHaveBeenCalledWith(401)
        expect(next).not.toHaveBeenCalled()
    })

    test('refuse un jeton invalide : 403', async () => {
        const req = { cookies: { token: 'faux.jeton.test' } }
        const res = fausseReponse()
        const next = jest.fn()

        await Authentificate(req, res, next)

        expect(res.status).toHaveBeenCalledWith(403)
        expect(next).not.toHaveBeenCalled()
    })

    test('refuse un jeton expiré : 403', async () => {
        const token = jwt.sign({ id: 1, role: 'client' }, process.env.SECRET_KEY, { expiresIn: -10 })
        const req = { cookies: { token } }
        const res = fausseReponse()
        const next = jest.fn()

        await Authentificate(req, res, next)

        expect(res.status).toHaveBeenCalledWith(403)
        expect(next).not.toHaveBeenCalled()
    })

    test('accepte un jeton valide', async () => {
        const token = jwt.sign({ id: 1, role: 'client' }, process.env.SECRET_KEY, { expiresIn: '3h' })
        const req = { cookies: { token } }
        const res = fausseReponse()
        const next = jest.fn()

        await Authentificate(req, res, next)

        expect(next).toHaveBeenCalled()
        expect(req.user).toMatchObject({ id: 1, role: 'client' })
    })
})

describe('Autorisation', () => {
    test('refuse un client sur une route admin : 403', async () => {
        const req = { user: { id: 1, role: 'client' } }
        const res = fausseReponse()
        const next = jest.fn()

        await Autorisation(req, res, next)

        expect(res.status).toHaveBeenCalledWith(403)
        expect(next).not.toHaveBeenCalled()
    })

    test('laisse passer un admin', async () => {
        const req = { user: { id: 2, role: 'admin' } }
        const res = fausseReponse()
        const next = jest.fn()

        await Autorisation(req, res, next)

        expect(next).toHaveBeenCalled()
        expect(res.status).not.toHaveBeenCalled()
    })
})
