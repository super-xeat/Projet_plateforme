
import { useState, useEffect } from "react"
import { useAuth } from "../../context/AuthContext"
import { FaTrashAlt } from "react-icons/fa";
import { useSearchParams } from "react-router-dom";
import { VscChevronRightCompact } from "react-icons/vsc";
import { VscChevronLeftCompact } from "react-icons/vsc";
import './AdminSite.css'


export default function AdminSite() {

    const [products, setProducts] = useState([])
    const [mode, setMode] = useState('product')
    const [categorie, setCategorie] = useState('')
    const [listeUser, setListeUser] = useState([])

    const {getCategorie, listeCategorie} = useAuth()

    const [page, setPage] = useState(1)
    const [queryParams, setQueryParams] = useSearchParams()
    

    async function getProduits(categorie, page) {

        try {
            const response = await fetch(`/api/admin/obtenir_prod?id_categorie=${categorie}&page=${page}`, {
                method: 'GET',
                credentials: 'include'
            })

            if (response.ok) {
                const data = await response.json()
                setProducts(data.products)
            }

        } catch (error) {
            console.log('erreur :', error)
        }
    }

    async function deleteProduct(product_id) {
        try {
            const response = await fetch(`/api/admin/supprimer_produit/${product_id}`, {
                method: 'DELETE',
                credentials: 'include'
            })

            if (response.ok) {
                alert('produit supprimé')
                getProduits(page)
            }
        } catch (error) {
            console.log('error :', error)
        }
    }
    
    async function obtenirUser() {
        try {
            const response = await fetch('/api/user/obtenir_users', {
                method: 'GET',
                credentials: 'include'
            })

            if (response.ok) {
                const data = await response.json()
                setListeUser(data.users)
            }

        } catch (error) {
            console.log('error', error)
        }
    }


    useEffect(()=> {
        const paramsQuery = queryParams.get('page')
        if (!paramsQuery) {
            setQueryParams({page: 1})
        }

        getProduits(categorie, page)
        getCategorie()
        obtenirUser()
    }, [categorie, page])

    
    const filtre = categorie ? products?.filter(product => product.id_categorie === Number(categorie)) : products
    const catename = listeCategorie?.find(cate => cate.id_categorie === Number(categorie))

    
    return(
        <div className="product_admin_site">
                <div className="btn_admin">
                    <button onClick={()=>setMode('product')} aria-pressed={mode === 'product'} style={{
                            color: mode === 'product' ? 'white' : '#B0B0B0'
                        }}>Produits</button>

                    <button onClick={()=>setMode('user')} aria-pressed={mode === 'user'} style={{
                            color: mode === 'user' ? 'white' : '#B0B0B0'
                        }}>User</button>
                </div>
                {mode === 'product' && (
                    <div>
                        <div className="cate_container">
                            <h1>Liste de vos produits</h1>
                            <select onChange={(e)=>{setCategorie(e.target.value)}} value={categorie}>
                                <option value="">Tous les produits</option>
                                {listeCategorie?.map(cate => (
                                    <option value={cate.id_categorie} key={cate.id_categorie}>{cate.name}</option>
                                ))}    
                            </select>
                        </div>

                        <div>
                            {filtre && filtre.length > 0 && (
                            <table className="tableau_product">
                                <thead className="tableau">
                                    <tr>
                                        <th>produit</th>
                                
                                        <th>catégorie</th>
                                        <th>prix</th>
                                        <th>stock</th>
                                        <th>Supp</th>
                                    </tr>
                                </thead>

                                <tbody className="admin_container2">               
                                    {filtre.map((product)=> (
                                        <tr key={product.id_product}>
                                            
                                            <td>
                                                <div className="ligne1">
                                                    <div className="ligne1_image">
                                                        <img src={product.image} alt={product.name} className="admin_image"/>
                                                    </div>
                                                    <h3>{product.name}</h3>
                                                </div> 
                                            </td>              
                                                                                                                                                                    
                                            <td>{catename?.name}</td>
                                            <td>{product?.price}</td>
                                            <td>{product?.stock}</td>                                                                                          
                                            <td>
                                                <div className="trash">
                                                    <button onClick={()=>deleteProduct(Number(product.id_product))} aria-label={`Supprimer ${product.name}`}>
                                                        <FaTrashAlt size={20} aria-hidden="true"/>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>

                                <tfoot>
                                    <tr>
                                        <td colSpan={5}>
                                            <div className="pagination">
                                                <button onClick={()=>
                                                    setPage(page - 1)                           
                                                    } disabled={page <= 1} aria-label="Page précédente">
                                                    <VscChevronLeftCompact size={20} aria-hidden="true"/>
                                                </button>
                                                <h2>page {page} </h2>
                                                <button onClick={()=>
                                                    setPage(page + 1)                                  
                                                    } aria-label="Page suivante">
                                                    <VscChevronRightCompact size={20} aria-hidden="true"/>
                                                </button>
                                            </div>
                                        </td>

                                        
                                    </tr>
                                </tfoot>

                            </table>

                        )}
                        </div>

                    </div>
                )}

                {mode === 'user' && (
                    <div>
                        <br />
                        <h2 className="user_h2">Liste des Users</h2>
                        <table>
                            <thead className="user_titre">
                                <tr>
                                    <th>Pseudo</th>
                                    <th>Nom</th>
                                    <th>Prenom</th>
                                    <th>Adresse</th>
                                    <th>Email</th>
                                    <th>Supp</th>
                                </tr>
                            </thead>
                            <tbody>
                                {listeUser.map((user)=> (
                                    <tr className="user_tableau" key={user.id_user}>
                                        <td>{user.pseudo}</td>
                                        <td>{user.nom}</td>
                                        <td>{user.prenom}</td>
                                        <td>{user.adresse}</td>
                                        <td>{user.email}</td>
                                        <td>
                                            <button aria-label={`Supprimer l'utilisateur ${user.pseudo}`}>
                                                <FaTrashAlt size={26} aria-hidden="true"/>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
        </div>
    )
}