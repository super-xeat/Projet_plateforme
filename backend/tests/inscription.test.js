import bcrypt from 'bcrypt'
import { UserService_create } from '../services/userService.js'
import { find_user, create_user } from '../models/user.js'

jest.mock('../models/user.js', () => ({
    find_user: jest.fn(),
    create_user: jest.fn()
}))

jest.mock('bcrypt', () => ({
    hash: jest.fn()
}))

beforeEach(() => {
    jest.clearAllMocks()
    bcrypt.hash.mockResolvedValue('hash')
    create_user.mockResolvedValue(12)
})

test('cherche un compte existant par e-mail seulement', async () => {
    find_user.mockResolvedValue(null)
    await UserService_create('Martin', 'Léa', 'lea@mail.fr', 'motdepasse', '1 rue A', 'lea')
    expect(find_user).toHaveBeenCalledWith('lea@mail.fr')
    expect(create_user).toHaveBeenCalledWith('Martin', 'Léa', 'lea@mail.fr', 'hash', '1 rue A', 'client', 'lea')
})

test('refuse un e-mail déjà utilisé', async () => {
    find_user.mockResolvedValue(3)
    await expect(UserService_create('Durand', 'Paul', 'lea@mail.fr', 'motdepasse', '1 rue A', 'paul'))
        .rejects.toMatchObject({ status: 409 })
    expect(create_user).not.toHaveBeenCalled()
})
