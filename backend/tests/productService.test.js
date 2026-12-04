import {Get_categorie_service} from '../services/productService.js'
import { Get_categorie } from '../models/product.js'


jest.mock('../models/product.js', ()=>({
    Get_categorie: jest.fn()
}))

beforeEach(() => {
    jest.clearAllMocks()
})


test('renvoie la liste des categorie', async()=> {
    const categories = [
        { id_categorie: 1, name: 'Freinage' },
        { id_categorie: 2, name: 'Filtration' }
    ]
    Get_categorie.mockResolvedValue(categories)

    const result = await Get_categorie_service()

    expect(result).toEqual(categories)
})

test('refuse une liste vide', async()=> {
    Get_categorie.mockResolvedValue([])
    await expect(Get_categorie_service()).rejects.toMatchObject({ message: 'liste vide' })
})