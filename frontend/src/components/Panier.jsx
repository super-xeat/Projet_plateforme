
import { useState, useEffect } from "react"
import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"
import { FaTrashAlt } from "react-icons/fa";
import { Link } from "react-router-dom"
import './Panier.css'
 

export default function Panier() {

    const {profil, loading} = useAuth()
    const [panier, setPanier] = useState([])
    
    const navigate = useNavigate()

    console.log('profil ', profil)
    async function recupPanier(userId) {
        try {
            const response = await fetch(`/api/panier/obtenir_panier/${userId}`, {
                method: 'GET',
                credentials: 'include'
            })

            if (response.ok) {
                const data = await response.json()
                console.log(data) 
                if (data.panier.length === 0) {
                    navigate('/panier_vide')
                } else {
                    setPanier(data.panier)        
                    console.log('panier :', panier)     
                }              
            }

        } catch (error) {
            console.log('erreur dans recup_panier', error)
        }
    }

    const createCommande = async() => {
        try {
            const response = await fetch('/api/commande/create_commande', {
                method: 'POST',
                credentials: 'include',
            }) 

            if (response.ok) {
                alert('commande envoyé')
            }
        } catch (error) {
            console.log('erreur :', error)
        }
    }

    async function deleteProduct(id_product, id_panier) {
        try {
            const response = await fetch(`/api/panier/delete_product/${id_product}/${id_panier}`, {
                method: 'DELETE',
                credentials: 'include'
            })

            if (response.ok) {
                alert('produit supprimé du panier')
            }
        } catch (error) {
            console.log('erreur panier :', error)
        }
    }

    async function deleteAll(id_panier) {
        try {
            const response = await fetch(`/api/panier/delete_all/${id_panier}`, {
                method: 'DELETE',
                credentials: 'include'
            })
            if (response.ok) {
                alert('panier vidé')
            }
        } catch (error) {
            console.log('erreur', error)
        }
    }

    async function updateQuantity(quantity, id_product, id_panier) {
        try {
            const response = await fetch(`/api/panier/update_quantity/${id_product}/${id_panier}`, { 
                method: 'PATCH',
                credentials: 'include',
                headers: {'content-type': 'application/json'},
                body: JSON.stringify({
                    quantity: quantity
                })
        })
        if (response.ok) {
            console.log('update réussi')
        }
        } catch (error) {
            console.log('error :', error)
        }
    }

    function decremente(id, quantityPanier) {       
        const nouvelle = quantityPanier - 1
        if (nouvelle <= 0) {
            deleteProduct(id)           
        } else {
            setPanier(panier.map(p => p.id_product === id ? {...p, quantity: nouvelle} : p))
            updateQuantity(nouvelle, id, panier[0].id_panier)
        }
    }

    function incremente(id, quantityPanier) {
        setPanier(panier.map(produit => id === produit.id_product ? ({...produit, quantity: quantityPanier + 1}) : produit) )
        updateQuantity(quantityPanier, id, panier[0].id_panier)
    }
    


    useEffect(()=> {
        
        if (loading) return

        if (!profil) {
            navigate('/login')
        } else {
            const userId = profil.id
            
            recupPanier(userId)
        } 
    }, [profil, loading])


    let result = panier.reduce((somme, item)=> somme + Number((item.quantity * item.price).toFixed(2)), 0)
    const fraisLivraison = result >= 50 ? 0 : 4.90
    const totalTTC = result + fraisLivraison
    
    
    
    return(
        <div className="panier">
            <title>Mon panier · AutoPièce</title>
            <div className="conteneur_panier">
                <div className="panier0">
                    <div className="conteneur_titre">
                        <h1 className="titre">Mon Panier</h1>
                        <p className="nb_article"> {panier.length} articles</p>
                    </div>
                    <button className="btn_delete_all" onClick={()=>deleteAll(panier[0].id_panier)}>
                        <p style={{paddingRight: '0.5rem', fontWeight: '600'}}>vider le panier</p>
                        <FaTrashAlt size={20} aria-hidden="true"/>
                    </button>
                </div>

                
                <div className="panier1">
                    <div className="panier2">
                        {panier.map(item => (
                            <div key={item.id_product} className="panier_card">
                                <div className="card_panier">
                                    <img src={item.image} alt={item.name} className="panier_image"/>
                                    <div className="panier_card2">
                                        <Link to={`/product_card/${item.id_product}`} className="lien_product">{item.name}</Link>
                                        <div className="btn_button">
                                            <div className="panier_button">
                                                <button className="btn1" onClick={()=>decremente(item.id_product, item.quantity)} aria-label={`Diminuer la quantité de ${item.name}`}>-</button>
                                                <p className="stock" aria-live="polite">{item.quantity}</p>
                                                <button className="btn2" onClick={()=>incremente(item.id_product, item.quantity)} aria-label={`Augmenter la quantité de ${item.name}`}>+</button>
                                            </div>
                                            <button className="trash_btn" onClick={()=>deleteProduct(item.id_product, item.id_panier)} aria-label={`Retirer ${item.name} du panier`}>
                                                <FaTrashAlt size={20} aria-hidden="true"/>
                                            </button>
                                        </div>
                                    </div>
                                    
                                </div>
                                <p>{item.price} €</p>
                            </div>
                        ))}
                    </div>
                    <div className="formulaire">
                        <h2 className="form_titre">Récapitulatif</h2>
                        <hr />
                        <div className="formulaire2">
                            <div className="sous-total">
                                <p>sous-total</p>
                                <p>{result.toFixed(2)} €</p>
                            </div>
                            <div className="livraison">
                                <p>livraison</p>
                                <p>{fraisLivraison > 0 ? '4,90 €': 'gratuite'}</p>
                            </div>
                        </div>
                        <hr />
                        <div className="formulaire3">
                            <div className="total">
                                <p>Total TTC</p>
                                <p>{totalTTC.toFixed(2)} €</p>
                            </div>
                            <div className="btn-commande">
                                <button onClick={()=>createCommande()}>Passez commande</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}