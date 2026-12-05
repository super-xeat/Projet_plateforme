import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import { Login_service } from '../services/userService.js'
import { Login } from '../models/user.js'

jest.mock('../models/user.js', () => ({
    Login: jest.fn()
}))

jest.mock('bcrypt', () => ({
    compare: jest.fn()
}))

process.env.SECRET_KEY = 'cle_de_test'

const user = { id_user: 3, email: 'test@mail.fr', mot_de_passe: 'hash', role: 'client' }

beforeEach(() => {
    jest.clearAllMocks()
    jest.spyOn(console, 'log').mockImplementation(() => {})
})

test('refuse un champ manquant', async () => {
    await expect(Login_service('test@mail.fr', '')).rejects.toMatchObject({ status: 400 })
    expect(Login).not.toHaveBeenCalled()
})

test('refuse un e-mail inconnu', async () => {
    Login.mockResolvedValue(undefined)
    await expect(Login_service('inconnu@mail.fr', 'motdepasse')).rejects.toMatchObject({ status: 401 })
    expect(bcrypt.compare).not.toHaveBeenCalled()
})

test('refuse un mauvais mot de passe', async () => {
    Login.mockResolvedValue([user])
    bcrypt.compare.mockResolvedValue(false)

    await expect(Login_service('test@mail.fr', 'faux')).rejects.toMatchObject({ status: 401, 
        message: 'erreur identifiant' })
})

test('crée un jeton avec le bon mot de passe', async () => {
    Login.mockResolvedValue([user])
    bcrypt.compare.mockResolvedValue(true)

    const result = await Login_service('test@mail.fr', 'bon')

    expect(bcrypt.compare).toHaveBeenCalledWith('bon', 'hash')
    expect(result.user).toEqual(user)
    expect(jwt.verify(result.token, 'cle_de_test')).toMatchObject({ id: 3, role: 'client' })
})

test('refuse un e-mail inconnu (tableau vide renvoyé par mysql2)', async () => {
    Login.mockResolvedValue([])
    await expect(Login_service('inconnu@mail.fr', 'motdepasse')).rejects.toMatchObject({ status: 401 })
})
