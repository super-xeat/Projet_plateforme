import { useState, useEffect } from "react"
import { useAuth } from "../../context/AuthContext"
import { RiCloseLargeFill } from "react-icons/ri";
import './AjoutProduit.css'

export default function AjoutProduit({onButton}) {

    const [nameProduct, setNameProduct] = useState('')
    const [description, setDescription] = useState('')
    const [price, setPrice] = useState('')
    const [image, setImage] = useState('')
    const [stock, setStock] = useState('')

    const [productCateId, setProductCateId] = useState('')
    const [productId, setProductId] = useState('')

    const [nameCars, setNameCars] = useState([])
    const [productVehicule, setProductVehicule] = useState([])

    const {getCategorie, listeCategorie, getVehicule, listeVehicule} = useAuth()

    useEffect(()=> {
        getCategorie()
        getVehicule()
    }, [] )


    async function creationProduit() {
        try {
            const response = await fetch('/api/admin/ajout_produit', {
                method: 'POST',
                headers: {'content-type': 'application/json'},
                credentials: 'include',
                body: JSON.stringify({
                    name: nameProduct,
                    description: description,
                    price: price,
                    stock: stock,
                    image: image,
                    id_categorie: productCateId,
                    valuesVehicule: productVehicule
                })
            })
            if (response.ok) {
                alert('nouveau produit créer')
            }
        } catch (error) {
            console.log('erreur :', error)
        }
    }

    function remplissage(value) {
        const car = listeVehicule.find(c => c.id_vehicule === Number(value))
        setNameCars([...nameCars, car.name])
        setProductVehicule([...productVehicule, value])
        setProductId('')
    }

    function handleSubmit(e) {
        e.preventDefault()
        creationProduit()
        setNameProduct('')
        setDescription('')
        setPrice('')
        setImage('')
        setStock('')

        setProductCateId('')
        setProductId('')

        setProductVehicule([])
        setNameCars([])
    }

    return(
            <div className="conteneur">
                <div className="conteneur_button">
                    <button onClick={()=>onButton(false)}>
                        <RiCloseLargeFill size={20}/>
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="formulaire_ajout_produit">
                    
                    <input onChange={(e)=>setNameProduct(e.target.value)} value={nameProduct} type="text" placeholder="nom du produit"/>
                    <input onChange={(e)=>setDescription(e.target.value)} value={description} type="text" placeholder="description"/>
                    <input onChange={(e)=>setPrice(e.target.value)} value={price} type="number" placeholder="prix"/>
                     
                    <input onChange={(e)=>setImage(e.target.value)} value={image} type="text" placeholder="copiez une URL"/>
                    <input onChange={(e)=>setStock(e.target.value)} value={stock} type="number" placeholder="ajouter la quantité disponible"/>

                    <select onChange={(e)=>setProductCateId(e.target.value)} value={productCateId}>
                        {listeCategorie.map((categorie)=> (
                            <option key={categorie.id_categorie} value={categorie.id_categorie}>
                                {categorie.name}
                            </option>
                        ))}
                    </select>
                    
                    {nameCars.map((car, index)=> (
                        <p key={index}>{car}</p>
                    ))}

                    <select onChange={(e)=>remplissage(e.target.value)} value={productId}>
                        {listeVehicule.map((vehicule)=>(
                            <option key={vehicule.id_vehicule} value={vehicule.id_vehicule}>
                                {vehicule.name}
                            </option>
                        ))}
                    </select>

                    <button type="submit" className="ajout_prod_btn">Enregistrer ce produit</button>
                </form>
            </div>
    )
}