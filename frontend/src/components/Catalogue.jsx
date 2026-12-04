
import { useState, useEffect } from "react"
import { useAuth } from "../context/AuthContext"
import { Link } from "react-router-dom"
import { useParams, useSearchParams, useNavigate } from "react-router-dom"
import { VscChevronRightCompact } from "react-icons/vsc";
import { VscChevronLeftCompact } from "react-icons/vsc";
import { FaSearch } from "react-icons/fa";
import './Catalogue.css'


export default function Catalogue() {

    const [listeProduct, setListeProduct] = useState([])
    const {getCategorie, listeCategorie, ajouterPanier, profil} = useAuth()
    const [queryParams, setQueryParams] = useSearchParams()
    const [totalPage, setTotalPage] = useState(0)

    const recherche = queryParams.get('valeur') || ''  
    const page = parseInt(queryParams.get('page')) || 1

    const {id_categorie} = useParams()
    const navigate = useNavigate()

    async function obtenirProduct(id_categorie, page, recherche) {
        try {
            const response = await fetch(`/api/product/obtenir_product/${id_categorie}?valeur=${encodeURIComponent(recherche)}&page=${page}`, {
                method: 'GET'              
            })

            if (response.ok) {
                const data = await response.json()
                setListeProduct(data.listeProduct)
                setTotalPage(data.total)
                
            }
        } catch (error) {
            console.log('error', error)
        }
    }

    async function obtenirAll(page, recherche) {
        try {
            const response = await fetch(`/api/product/obtenir_all?valeur=${encodeURIComponent(recherche)}&page=${page}`)
            if (response.ok) {
                const data = await response.json()
                setListeProduct(data.productAll)
                setTotalPage(data.total)
            }
        } catch (error) {
            console.log('error :', error)
        }
    }

    useEffect(() => {
        getCategorie()
    }, [])

    useEffect(() => {
        if(id_categorie) obtenirProduct(id_categorie, page, recherche)
        else obtenirAll(page, recherche)
    }, [page, id_categorie, recherche])

    

    return(
        <div className="catalogue">
            <h1 className="piece">Toute les pièces</h1>
            <div className="recherche_catalogue">
                <form onSubmit={(e)=>e.preventDefault()} className="recherche_formulaire">
                    <input onChange={(e)=>{
                        setQueryParams({ valeur: e.target.value, page: 1 })
                        
                    }} value={recherche} type="text" placeholder="Rechercher dans le catalogue"/>
                    <div className="search_btn">
                        <FaSearch color="grey"/>
                    </div>
                    
                </form>
            </div>

            <div className="categorie_catalogue">
                <button onClick={()=>{
                    navigate(`/catalogue`)
                    }} className="tous">Tous</button>
                {listeCategorie.map((categorie)=> (
                    <div className="categorie_card" key={categorie.id_categorie}>
                        
                        <button onClick={()=>{
                                navigate(`/catalogue/${categorie.id_categorie}`)
                                                     
                                }}>
                            {categorie.name}
                        </button>
                    </div>
                ))}
            </div>

            <h1 className="resultat">résultats : {listeProduct.length} sur {totalPage}</h1>
 
            
                <div className="listeproduct">
                    {listeProduct?.map((product)=> (
                        <div key={product.id_product} className="product_card">
                            <Link to={`/product_card/${product.id_product}`} className="link">
                                <div className="product_card_link">
                                    <div className="card_image_wrapper">
                                        <img src={product.image} className="card_image" alt={product.name} />
                                    </div>
                                    <h3 className="card_name">{product.name}</h3>
                                    
                                </div>
                            </Link> 
                            <div className="panier_btn">
                                <h2>{product.price} €</h2>
                                <button onClick={()=> profil ? ajouterPanier(product.id_product, 1, profil.id) : navigate('/login')} className="btn_ajouter">+ Panier</button>
                            </div> 
                        </div>
                    ))}
                     
                </div>
            
            <div className="btn_pagination">
                <button onClick={()=>setQueryParams({valeur: recherche, page: page - 1})} className="diminu">
                    <VscChevronLeftCompact size={20}/>
                </button>
                <h2>page : {page}</h2>
                <button onClick={()=>setQueryParams({valeur: recherche, page: page + 1})} className="augmente">
                    <VscChevronRightCompact size={20}/>
                </button>
            </div>
        </div>
    )
}