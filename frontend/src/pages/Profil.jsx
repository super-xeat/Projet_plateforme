import { useAuth } from "../context/AuthContext"
import { useState, useEffect } from "react"
import { useSearchParams } from "react-router-dom"
import { VscChevronRightCompact } from "react-icons/vsc";
import { VscChevronLeftCompact } from "react-icons/vsc";
import { useNavigate } from "react-router-dom";
import './Profil.css'



export default function Profil({onMode}) {

    const {profil, logout} = useAuth()
    const [mode, setMode] = useState('profil')
    const [userProfil, setUserProfil] = useState({})
    const [modeAdmin, setModeAdmin] = useState('profil_admin')

    const [nbCommande, setNbCommande] = useState(null)
    const [stock, setStock] = useState(null)
    const [chiffreAffaire, setChiffreAffaire] = useState(null)
    const [prodStock, setProdStock] = useState([])

    const [user, setUser] = useState({})
    const [searchParams, setSearchParams] = useSearchParams()

    const [cours, setCours] = useState(null)
    const [passer, setPasser] = useState(null)

    const [ouvert, setOuvert] = useState(null)
    const [idOrder, setIdOrder] = useState(null)

    const page = parseInt(searchParams.get('page')) || 1
    const navigate = useNavigate()

    async function recupProfil(id_user) {
        
        try {
            const response = await fetch(`/api/user/obtenir_user/${id_user}`, {
                method: 'GET',
                credentials: 'include'
            })
            if (response.ok) {
                const data = await response.json()
                console.log('data', data)
                setUserProfil(data.user)
            }
        } catch (error) {
            console.log('erreur :', error)
        }
    }

    async function updateProfil(id_user) {
        try {
            const response = await fetch(`/api/user/update_profil/${id_user}`, {
                method: 'PATCH',
                credentials: 'include',
                headers: {'content-type': 'application/json'},
                body: JSON.stringify(user)
            })

            if(response.ok) {
                alert('user modifié')
            }

        } catch (error) {
            console.log('erreur :', error)
        }
    }

    async function getNbCommande() {
        try {
            const response = await fetch(`/api/admin/nb_commande`, {
                method: 'GET',
                credentials: 'include'
            })
            if (response.ok) {
                const data = await response.json()
                setNbCommande(data.nb_commande)
            }
        } catch (error) {
            console.log('erreur :', error)
        }
    }

    async function getChiffreAffaire() {
        try {
            const response = await fetch(`/api/admin/chiffre_affaire`, {
                method: 'GET',
                credentials: 'include'
            })
            if (response.ok) {
                const data = await response.json()
                setChiffreAffaire(data.chiffre_affaire)
            }
        } catch (error) {
            console.log('erreur :', error)
        }
    }

    async function getStockCritique() {
        try {
            const response = await fetch(`/api/admin/stock_critique`, {
                method: 'GET',
                credentials: 'include'
            })
            if (response.ok) {
                const data = await response.json()
                setStock(data.stock_critique)
            }
        } catch (error) {
            console.log('erreur :', error)
        }
    }

    async function getListeStockCritique(page) {
        try {
            const response = await fetch(`/api/admin/product_critique_liste?page=${page}`, {
                method: 'GET',
                credentials: 'include'
            })
            if (response.ok) {
                const data = await response.json()
                setProdStock(data.liste_product_critique)
            }
        } catch (error) {
            console.log('erreur :', error)
        }
    }

    async function getCommandesEnCours() {
        try {
            const response = await fetch('/api/commande/commande_cours', {
                method: 'GET',
                credentials:'include'
            })
            if (response.ok) {
                const data = await response.json()
                setCours(data.commande_cours)
                
            }
        } catch (error) {
            console.log('erreur :', error)
        }
    }

    async function getCommandesPassees() {
        try {
            const response = await fetch('/api/commande/commande_passer', {
                method: 'GET',
                credentials:'include'
            })
            if (response.ok) {
                const data = await response.json()
                setPasser(data.commande_passer)
                
            }
        } catch (error) {
            console.log('erreur :', error)
        }
    }

    function handleChange(e) {       
        setUser({...user, [e.target.name]: e.target.value})       
    }

    function handleSubmit(e) {
        e.preventDefault()
        if (profil.id) {
            updateProfil(profil.id)
            recupProfil(profil.id)
        }
    }

    useEffect(() => {
        if (profil?.id) recupProfil(profil.id)
    }, [profil?.id])

    useEffect(() => {
        if (onMode === 'client') {
            getCommandesEnCours()
            getCommandesPassees()
        }
    }, [onMode])

    useEffect(() => {
        if (onMode === 'admin') {
            getNbCommande()
            getStockCritique()
            getChiffreAffaire()
        }
    }, [onMode])

    useEffect(() => {
        if (onMode === 'admin') getListeStockCritique(page)
    }, [onMode, page])

    const commandefiltre = cours?.find(product => product.id_commande === idOrder)
    const commandefiltre2 = passer?.find(product => product.id_commande === idOrder)
        
    return(
        <div>
            
            {onMode === 'client' && (
                <div className="component_profil">
                <div className="component_client">
                    <title>Mon compte · AutoPièce</title>
                    <h1 className="profil_title1">Mon compte</h1>
                    <h3 className="profil_title2">{userProfil.pseudo ?? profil?.pseudo}</h3>
                    <p className="profil_title3">{userProfil.email ?? profil?.email}</p>
                    <button onClick={async () => { await logout(); navigate('/') }}>
                        Se déconnecter
                    </button>
                    <div className="client_profil">
                        <button onClick={()=>{setMode('profil'), setOuvert(null), setIdOrder(null)}} aria-pressed={mode === 'profil'}>profil</button>
                        <button onClick={()=>{setMode('commande passé'), setOuvert(null), setIdOrder(null)}} aria-pressed={mode === 'commande passé'}>commandes passées</button>
                        <button onClick={()=>{setMode('en cours'), setOuvert(null), setIdOrder(null)}} aria-pressed={mode === 'en cours'}>commandes en cours</button>
                        <div className="barre_profil"></div>
                        {mode === 'profil' && (
                            <div className="profil_client">
                                
                                <form onSubmit={handleSubmit} className="formulaire_profil">
                                    <label htmlFor="client_nom">nom</label>
                                    <input id="client_nom" autoComplete="family-name" onChange={handleChange} value={user.nom ?? userProfil.nom ?? ''} name="nom" type="text"/>
                                    <label htmlFor="client_prenom">prénom</label>
                                    <input id="client_prenom" autoComplete="given-name" onChange={handleChange} value={user.prenom ?? userProfil.prenom ?? ''} name="prenom" type="text"/>
                                    <label htmlFor="client_email">email</label>
                                    <input id="client_email" autoComplete="email" onChange={handleChange} value={user.email ?? userProfil.email ?? ''} name="email" type="email"/>
                                    <label htmlFor="client_adresse">adresse</label>
                                    <input id="client_adresse" autoComplete="street-address" onChange={handleChange} value={user.adresse ?? userProfil.adresse ?? ''} name="adresse" type="text"/>
                                    <label htmlFor="client_pseudo">pseudo</label>
                                    <input id="client_pseudo" autoComplete="nickname" onChange={handleChange} value={user.pseudo ?? userProfil.pseudo ?? ''} name="pseudo" type="text" />
                                    <button type="submit">Enregistrer les modifications</button>
                                </form>
                            </div>
                        )}
                    </div>

                    {mode === 'commande passé' && (
                        <div>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Adresse de livraison</th>
                                        <th>Total</th>
                                        <th>Statut</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {passer?.map(commande => (
                                        <tr key={commande.id_commande}>
                                            <td>{commande.date}</td>
                                            <td>{commande.adresse_livraison}</td>
                                            <td>{commande.montant_total}</td>
                                            <td>{commande.statut}</td>
                                            <td>
                                                <button onClick={()=>{
                                                    setOuvert('ouvert'), 
                                                    setIdOrder(commande.id_commande)}}
                                                    >Voir produits
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            <div>
                                {ouvert === 'ouvert' && (
                                    <div className="commandefiltre">
                                        {commandefiltre2?.listeproduct?.map((prod, index) => (
                                            <div key={index} className="commandefiltre_prod">
                                                <div className="comfiltre1">
                                                    <div className="image_wrap">
                                                        <img src={prod.image} alt={prod.name} className="image_commande"/>
                                                    </div>
                                                    <p className="commandefiltre_title">{prod.name}</p>                          
                                                </div>
                                                
                                                <p className="commandefiltre_quantity">x {prod.quantity}</p>
                                                <p className="commandefiltre_price">{prod.price}e</p>
                                            </div>
                                        ))}
                                        <button onClick={()=>{setIdOrder(null), setOuvert(null)}} className="commandefiltre_btn">Fermer</button>
                                    </div>
                                )}
                                
                            </div>
                        </div>
                    )}

                    {mode === 'en cours' && (
                        <div>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Adresse de livraison</th>
                                        <th>Total</th>
                                        <th>Statut</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cours?.map(commande => (
                                        <tr key={commande.id_commande}>
                                            <td>{commande.date}</td>
                                            <td>{commande.adresse_livraison}</td>
                                            <td>{commande.montant_total}</td>
                                            <td>{commande.statut}</td>
                                            <td>
                                                <button onClick={()=>{
                                                    setOuvert('ouvert'), 
                                                    setIdOrder(commande.id_commande)}}
                                                    >Voir produits
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            <div>
                                {ouvert === 'ouvert' && (
                                    <div className="commandefiltre">
                                        {commandefiltre?.listeproduct?.map((prod, index) => (
                                            <div key={index} className="commandefiltre_prod">
                                                <div className="comfiltre1">
                                                    <div className="image_wrap">
                                                        <img src={prod.image} alt={prod.name} className="image_commande"/>
                                                    </div>
                                                    <p className="commandefiltre_title">{prod.name}</p>                          
                                                </div>

                                                <p className="commandefiltre_quantity">x {prod.quantity}</p>
                                                <p className="commandefiltre_price">{prod.price}e</p>
                                            </div>
                                        ))}
                                        <button onClick={()=>{setIdOrder(null), setOuvert(null)}} className="commandefiltre_btn">Fermer</button>
                                    </div>
                                )}
                                
                            </div>
                        </div>
                    )}
                </div>
                </div>
            )}

            {onMode === 'admin' && (
                <div className="component_admin">
                    <h1 className="profil_title_admin">{userProfil.pseudo ?? profil.pseudo}</h1>
                    <h2 className="profil_title_admin2">{userProfil.email ?? profil.email}</h2>
                    <button onClick={async () => { await logout(); navigate('/') }}>
                        Se déconnecter
                    </button>
                    <div className="btn_profil_selection">
                        <button onClick={()=>setModeAdmin('profil_admin')} aria-pressed={modeAdmin === 'profil_admin'} style={{
                            color : modeAdmin === 'profil_admin' ? 'white' : '#B0B0B0'
                        }}>Profil</button>
                        <button onClick={()=>setModeAdmin('statistique')} aria-pressed={modeAdmin === 'statistique'} style={{
                            color : modeAdmin === 'statistique' ? 'white' : '#B0B0B0'
                        }}>Statistique</button>                   
                    </div>

                    {modeAdmin === 'profil_admin' && (
                        
                        <form onSubmit={handleSubmit} className="formulaire_profil_admin">
                            <br /><br />
                            <label htmlFor="admin_nom">nom</label>
                            <input id="admin_nom" autoComplete="family-name" onChange={handleChange} value={user.nom ?? userProfil.nom ?? ''} name="nom" type="text"/>
                            <label htmlFor="admin_prenom">prénom</label>
                            <input id="admin_prenom" autoComplete="given-name" onChange={handleChange} value={user.prenom ?? userProfil.prenom ?? ''} name="prenom" type="text"/>
                            <label htmlFor="admin_email">email</label>
                            <input id="admin_email" autoComplete="email" onChange={handleChange} value={user.email ?? userProfil.email ?? ''} name="email" type="email"/>
                            <label htmlFor="admin_pseudo">pseudo</label>
                            <input id="admin_pseudo" autoComplete="nickname" onChange={handleChange} value={user.pseudo ?? userProfil.pseudo ?? ''} name="pseudo" type="text" />
                            <button type="submit">Enregistrer les modifications</button>
                        </form>
                    )} 

                    {modeAdmin === 'statistique' && (
                        <div>
                            <div className="stat1">
                                
                                <div className="bull_stat">
                                    <div>
                                        <h1>{nbCommande}</h1>
                                        <p>commande passé</p>
                                    </div>
                                    <div>
                                        <h1>{stock}</h1>
                                        <p>stock produit inférieur à 5</p>
                                    </div>
                                    <div>
                                        <h1>{chiffreAffaire}</h1>
                                        <p>chiffre d'affaire</p>
                                    </div>
                                </div>
                            </div>

                            <div className="stat2">
                                <table>
                                    <thead className="stat2_tableau">
                                        <tr>
                                            <th>Produit inférieur à 5</th>
                                            <th>Stock</th>
                                            <th>Prix</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {prodStock?.map((prod)=> (
                                            <tr key={prod.id_product} className="stat2_body">
                                                <td>
                                                   <div className="product_table">
                                                        <div className="image_wrap">
                                                            <img src={prod.image} alt={prod.name} className="stat2_image"/>
                                                        </div>
                                                        <h3>{prod.name}</h3>
                                                   </div>
                                                </td>
                                                <td>{prod.stock}</td>
                                                <td>{prod.price}</td>
                                            </tr>
                                        ))}
                                    </tbody> 
                                    <tfoot>
                                        <tr>
                                            <td>
                                                <div className="pagination_stock">
                                                    <button disabled={page <= 1} onClick={() => setSearchParams({ page: page - 1 })} className="btn_stats" aria-label="Page précédente">
                                                        <VscChevronLeftCompact color="white" size={20} aria-hidden="true"/>
                                                    </button>
                                                    <div className="stat_page">
                                                        <p>page : {page} sur {stock}</p>
                                                    </div>
                                                    <button disabled={page >= stock} onClick={() => setSearchParams({ page: page + 1 })} className="btn_stats" aria-label="Page suivante">
                                                        <VscChevronRightCompact color="white" size={20} aria-hidden="true"/>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}