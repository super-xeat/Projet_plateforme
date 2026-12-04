import {update_quantity_service,
    Ajouter_panier_ou_creer
} from '../services/panierService.js'
import { 
    update_quantity,
    Update_quantity,
    verify_panier,
    verify_product,
    ajouter_produit_panier,
    creer_panier
 } from '../models/panier.js'



jest.mock('../models/panier.js', ()=> ({
    update_quantity: jest.fn(),
    Update_quantity: jest.fn(),
    verify_panier: jest.fn(),
    verify_product: jest.fn(),
    ajouter_produit_panier: jest.fn(),
    creer_panier: jest.fn()
}))


beforeEach(() => {
    jest.clearAllMocks()
})

test('modifie le bon produit', async()=> {
    await update_quantity_service(4, 1, 10)
    expect(update_quantity).toHaveBeenCalledWith(4, 1, 10)
})

test.each([
    [0, 1, 10],
    [-3, 1, 10],
])('refuse la quantité %p', async (quantity, id_product, id_panier) => {
    await expect(update_quantity_service(quantity, id_product, id_panier)).rejects.toMatchObject({ status: 400, message: 'champs manquant' })
    expect(update_quantity).not.toHaveBeenCalled()
})

test('refuse si il manque un champs', async()=> {
    await expect(Ajouter_panier_ou_creer(2, 3, undefined)).rejects.toMatchObject({status: 400})
    expect(verify_panier).not.toHaveBeenCalled()
})

test('créer panier si le client en a pas', async()=> {
    creer_panier.mockResolvedValue(55)
    const resultat = await Ajouter_panier_ou_creer(1, 2, 7)
    expect(resultat).toBe(3)
    expect(creer_panier).toHaveBeenCalledWith(7)
    expect(ajouter_produit_panier).toHaveBeenCalledWith(1, 55, 2)
})

test('nouveau produit dans panier existant', async()=> {
    verify_panier.mockResolvedValue({ id_panier: 12 })
    const result = await Ajouter_panier_ou_creer(1, 2, 7)
    expect(result).toBe(2)
    expect(verify_product).toHaveBeenCalledWith(12, 1)
    expect(ajouter_produit_panier).toHaveBeenCalledWith(1, 12, 2)
})

test('si produit existe deja on additionne', async()=> {
    verify_panier.mockResolvedValue({ id_panier: 12 })
    verify_product.mockResolvedValue({ id_product: 1, quantity: 2 })
    const result = await Ajouter_panier_ou_creer(1, 3, 7)
    expect(result).toBe(1)
    expect(Update_quantity).toHaveBeenCalledWith(5, 12, 1)
    expect(ajouter_produit_panier).not.toHaveBeenCalled()
})