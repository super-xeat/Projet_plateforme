
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import './ProductCard.css'


export default function ProductCard() {

    const [product, setProduct] = useState([])
    const [mode, setMode] = useState('description')
    const [quantite, setQuantite] = useState(0)

    const {profil, ajouterPanier} = useAuth()
    const {id_product} = useParams()
    const navigate = useNavigate()


    function handleAjouter() {
        if (!profil) {
            navigate('/login')
            return
        }
        ajouterPanier(id_product, quantite, profil.id)
    }

    async function getProductDetail(id_product) {
        try {
            const response = await fetch(`/api/product/obtenir_product_card/${id_product}`, {
                method: 'GET'
            })

            if (response.ok) {
                const data = await response.json()
                setProduct(data.listeproductcard[0])
            }
        } catch (error) {
            console.log('erreur :', error)
        }
    }

    useEffect(()=> {
        getProductDetail(id_product)
    }, [id_product])

    return(
        <div className="Product_card">
            <title>{product.name ? `${product.name} · AutoPièce` : 'Détail du produit · AutoPièce'}</title>
            <h1 className="titre_detail">Détail du produit</h1>
            <br />
            <hr />
            <br />
            <div>                 
                {product && (
                    <div className="product">
                        <img src={product.image} alt={product.name} className="image_product"/>
                        <div className="container_product"> 
                            <h2 className="name">{product.name}</h2>
                            <p className="price">{product.price} €</p>
                             
                            <p className="stock_produit">Plus que {product.stock} en stock</p>
                            <div className="container_product">
                                
                                <div className="container_product2">
                                    <div className="stock_selector">
                                        <button aria-label="Diminuer la quantité" onClick={()=>setQuantite(quantite - 1)} disabled={quantite <= 0}>-</button>
                                        <span aria-live="polite">{quantite}</span>
                                        <button aria-label="Augmenter la quantité" onClick={()=>setQuantite(quantite + 1)} disabled={quantite >= Number(product.stock)}>+</button>
                                    </div>

                                    <button className="btn_panier" onClick={handleAjouter} disabled={profil && quantite <= 0}>Ajouter au panier</button>
                                </div>               
                            </div>
                            
                            <Link to={profil ? '/panier' : '/login'} className="voir_panier">voir le panier</Link>
                        </div>
                        
                    </div>
                )}            
            </div>

            <br /><br /><br /><br />

            <div className="button_mode">
                <button onClick={()=>setMode('description')} aria-pressed={mode === 'description'}>Description</button>
                <button onClick={()=>setMode('info')} aria-pressed={mode === 'info'}>Info</button>
                <button onClick={()=>setMode('livraison')} aria-pressed={mode === 'livraison'}>Livraison</button>
            </div>

            <br />
            <br />
            {mode === 'description' && (
                <div>
                    {product.description}
                </div> 
                
            )}

            {mode === 'livraison' && (
                <div className="info">
                    <p>Livraison offerte dès 50 € d'achat, 4,90 € en dessous.</p>
                </div>
            )}

            {mode === 'info' && (
                <div className="info">
                    <p>Livraison gratuite dès 50 euro d'achat</p>
                    <p>Garantie 2 ans</p>
                    <p>Retour gratuit sous 30 jours</p>
                </div>
            )}
        </div>
    )
} 