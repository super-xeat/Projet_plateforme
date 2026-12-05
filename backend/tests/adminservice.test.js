import { 
    Ajout_annees_service,
    Ajout_marque_service,
    nb_commande_service,
    stock_critique_service,
    delete_product_service,
    modify_commande_service
 } from '../services/AdminService.js'
import { 
    Ajout_annees,
    Ajout_marque,
    nbcommande,
    stock_critique,
    delete_product,
    modify_commande
 } from '../models/admin.js'


jest.mock('../models/admin.js', () => ({
    Ajout_annees: jest.fn(),
    Ajout_marque: jest.fn(),
    nbcommande: jest.fn(),
    stock_critique: jest.fn(),
    delete_product: jest.fn(),
    modify_commande: jest.fn()
}))

beforeEach(() => {
    jest.clearAllMocks()
})


test('refuse une année vide', async () => {
    await expect(Ajout_annees_service('')).rejects.toMatchObject({ status: 400 })
})
test('enregistre une année valide', async () => {
    await Ajout_annees_service('2020')

    expect(Ajout_annees).toHaveBeenCalledWith('2020')
})


test('refuse une marque vide', async () => {
    await expect(Ajout_marque_service('')).rejects.toMatchObject({ status: 400 })
})
test('enregistre marque valide', async()=> {
    await Ajout_marque_service('Peugeot')
    expect(Ajout_marque).toHaveBeenCalledWith('Peugeot')
})


test('il y a 12 commande', async()=> {
    nbcommande.mockResolvedValue(12)

    const resultat = await nb_commande_service()

    expect(resultat).toBe(12)
})

test('il ny a aucune commande', async()=> {
    nbcommande.mockResolvedValue(0)
    await expect(nb_commande_service()).resolves.toBe(0)
})


test('il y a 3 stock_critique', async()=> {
    stock_critique.mockResolvedValue(3)
    const resultat = await stock_critique_service()

    expect(resultat).toBe(3)
})

test('zero stock critique', async()=> {
    stock_critique.mockResolvedValue(0)
    await expect(stock_critique_service()).resolves.toBe(0)
})


test('refuse de supprimer sans id_product', async()=> {
    await expect(delete_product_service()).rejects.toMatchObject({ message: 'il manque id_product' })
    expect(delete_product).not.toHaveBeenCalled()
})

test('supprime le bon produit', async()=> {
    await delete_product_service(8)
    expect(delete_product).toHaveBeenCalledWith(8)
})


test.each([
    [undefined, 8],         
    ['livré', undefined],   
])('refuse de modifier la commande (statut=%p, id=%p)', async (statut, id_commande) => {
    await expect(modify_commande_service(statut, id_commande)).rejects.toMatchObject({ message: 'champs manquant' })
    expect(modify_commande).not.toHaveBeenCalled()
})

test('change le statut de la bonne commande', async () => {
    await modify_commande_service('livré', 5)
    expect(modify_commande).toHaveBeenCalledWith('livré', 5)
})

test('refuse de supprimer un produit déjà commandé', async () => {
    delete_product.mockRejectedValue({ code: 'ER_ROW_IS_REFERENCED_2' })
    await expect(delete_product_service(8)).rejects.toMatchObject({ status: 409 })
})
