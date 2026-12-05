import { passer_commande_service } from '../services/commandeService.js'
import {
    commande,
    commande_panier,
    recup_prod,
    update_product_stock,
    supp_panier,
    trouver_panierProduct,
    trouver_prix,
    trouver_adresse
} from '../models/commande.js'
import { db } from '../database/config.js'

jest.mock('../models/commande.js', () => ({
    commande: jest.fn(),
    commande_panier: jest.fn(),
    recup_prod: jest.fn(),
    update_product_stock: jest.fn(),
    supp_panier: jest.fn(),
    trouver_panierProduct: jest.fn(),
    trouver_prix: jest.fn(),
    trouver_adresse: jest.fn()
}))

jest.mock('../database/config.js', () => ({
    db: { getConnection: jest.fn() }
}))

const connection = {
    beginTransaction: jest.fn(),
    commit: jest.fn(),
    rollback: jest.fn(),
    release: jest.fn()
}

beforeEach(() => {
    jest.clearAllMocks()
    jest.spyOn(console, 'log').mockImplementation(() => {})
    db.getConnection.mockResolvedValue(connection)
    trouver_adresse.mockResolvedValue('12 rue des Lilas')
    trouver_panierProduct.mockResolvedValue([{ id_product: 5, quantity: 2 }])
    trouver_prix.mockResolvedValue('10.50')
    commande.mockResolvedValue(42)
    recup_prod.mockResolvedValue(8)
    update_product_stock.mockResolvedValue()
})

test('refuse un utilisateur absent', async () => {
    await expect(passer_commande_service()).rejects.toMatchObject({ message: 'il manque id' })
    expect(db.getConnection).not.toHaveBeenCalled()
})

test('refuse un panier vide', async () => {
    trouver_panierProduct.mockResolvedValue([])
    await expect(passer_commande_service(1)).rejects.toMatchObject({ message: 'liste de produit vide' })
    expect(db.getConnection).not.toHaveBeenCalled()
})

test('crée la commande, baisse le stock et vide le panier', async () => {
    await passer_commande_service(1)

    expect(connection.beginTransaction).toHaveBeenCalled()
    // 2 x 10,50 = 21 € : sous 50 €, la livraison (4,90 €) est ajoutée
    expect(commande).toHaveBeenCalledWith(connection, expect.any(Date), 'en cours', 25.9, 1, '12 rue des Lilas')
    expect(update_product_stock).toHaveBeenCalledWith(connection, 6, 5)
    expect(commande_panier).toHaveBeenCalledWith(connection, 42, 5, 2, 10.5)
    expect(supp_panier).toHaveBeenCalledWith(connection, 1)
    expect(connection.commit).toHaveBeenCalled()
    expect(connection.rollback).not.toHaveBeenCalled()
    expect(connection.release).toHaveBeenCalled()
})

test('annule tout si une étape échoue', async () => {
    update_product_stock.mockRejectedValue(new Error('panne base'))

    await expect(passer_commande_service(1)).rejects.toThrow('panne base')

    expect(connection.rollback).toHaveBeenCalled()
    expect(connection.commit).not.toHaveBeenCalled()
    expect(supp_panier).not.toHaveBeenCalled()
    expect(connection.release).toHaveBeenCalled()
})

test('offre la livraison à partir de 50 €', async () => {
    trouver_panierProduct.mockResolvedValue([{ id_product: 5, quantity: 5 }])
    await passer_commande_service(1)
    expect(commande).toHaveBeenCalledWith(connection, expect.any(Date), 'en cours', 52.5, 1, '12 rue des Lilas')
})

test('refuse la commande si le stock est insuffisant et annule tout', async () => {
    recup_prod.mockResolvedValue(1)

    await expect(passer_commande_service(1)).rejects.toMatchObject({ status: 400 })

    expect(update_product_stock).not.toHaveBeenCalled()
    expect(connection.rollback).toHaveBeenCalled()
    expect(connection.commit).not.toHaveBeenCalled()
    expect(supp_panier).not.toHaveBeenCalled()
})
