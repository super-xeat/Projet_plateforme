import './Accueil.css'
import { useAuth } from '../context/AuthContext'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { FaLongArrowAltRight } from "react-icons/fa";


export default function Accueil() {

    const {getCategorie, listeCategorie, listeFormulaire, setListeFormulaire} = useAuth()

    const [marque, setMarque] = useState('')
    const [model, setModel] = useState('')
    const [vehicule, setVehicule] = useState('')
    const [annees, setAnnees] = useState('')

    const navigate = useNavigate()

    async function rechercheVehicule(params) {
        try {
            const response = await fetch(`/api/product/recherche_product${params}`, {
                method: 'GET',
                credentials: 'include'
            })

            if (response.ok) {
                const data = await response.json()
                console.log('data :', data)
                setListeFormulaire(data.result)
            }
        } catch (error) {
            console.log('error :', error)
        }
    }

    async function handleFormulaire(e) {
        e.preventDefault()
        let params = ''
        if (marque) {
            if (params === '') {
                params += `?marque=${marque}`
                setMarque('')
            } else {
                params += `&marque=${marque}`
                setMarque('')
            }
        } 
        if (model) {
            if (params === '') {
                params += `?model=${encodeURIComponent(marque)}`
                setModel('')
            } else {
                params += `&model=${encodeURIComponent(marque)}`
                setModel('')
            }
        }
        if (vehicule) {
            if (params === '') {
                params += `?vehicule=${encodeURIComponent(vehicule)}`
                setVehicule('')
            } else {
                params += `&vehicule=${encodeURIComponent(vehicule)}`
                setVehicule('')
            }
        }
        if (annees) {
            if (params === '') {
                params += `?annees=${annees}`
                setAnnees('')
            } else {
                params += `&annees=${annees}`
                setAnnees('')
            }
        }

        await rechercheVehicule(params)
        params = ''
        navigate('/catalogue')
    }

    useEffect(()=> {
        getCategorie()
    }, [])

    return(
        <div className="accueil">
            <title>AutoPièce · Toutes les pièces de votre véhicule</title>

            <div className='accueil_page1'>
            <div className="accueil1">
                <div className="accueil-titre1">
                    <p>pièce d'origine & performance</p>
                </div>
                <div className="accueil-titre2">
                    <h1>
                        <span>TOUTES LES</span>
                        <span>PIÈCES</span>
                        <span>DE VOTRE</span>
                        <span>VÉHICULE</span>
                    </h1>
                </div>
                <div className="accueil-titre3">
                    <p>Des miliers de référence disponibles. Livraison express,
                        prix compétitifs, qualité garantie.
                    </p>
                </div>
                <div className="accueil-bouton">
                    <Link to={'/catalogue'} className='accueil_btn1'>Parcourir le catalogue</Link>
                    <a href="#recherche_vehicule" className='accueil_btn2'>Chercher par véhicule</a>
                </div>
            </div>
            <div className="accueil2">
                
                <form onSubmit={handleFormulaire} className='formulaire_accueil' id="recherche_vehicule" aria-labelledby="titre_recherche_vehicule">
                    <h2 className="titre-form" id="titre_recherche_vehicule">
                        Trouver par véhicule
                    </h2>
                    <label htmlFor="accueil_marque">marque</label> 
                    <input id="accueil_marque" placeholder='entrez la marque' onChange={(e)=>setMarque(e.target.value)} value={marque}/>
                    
                    <label htmlFor="accueil_model">modèle</label>
                    <input id="accueil_model" placeholder='entrez le modèle' onChange={(e)=>setModel(e.target.value)} value={model}/>

                    <label htmlFor="accueil_annees">année</label>
                    <input id="accueil_annees" inputMode="numeric" placeholder='entrez une année' onChange={(e)=>setAnnees(e.target.value)} value={annees}/>
                    
                    <label htmlFor="accueil_motorisation">motorisation</label>
                    <input id="accueil_motorisation" placeholder='entrez une motorisation' onChange={(e)=>setVehicule(e.target.value)} value={vehicule}/>
                        

                    <button type='submit'>Trouver les pièces compatibles</button>
                </form>
                
            </div>
            </div>
            <hr />
            <div className="accueil3">
                <div>
                    <h2 className='accueil3_titre'>Catégories</h2>
                    <Link to={'/catalogue'} className='link_accueil'>
                    <FaLongArrowAltRight size={20} aria-hidden="true"/>Voir toutes les catégories</Link>
                </div>
                <div className='liste_categorie_accueil'>
                    {listeCategorie.map((categorie)=>(
                        <div key={categorie.id_categorie} className='categorie_card_accueil'>
                            <img src={categorie.image} alt={categorie.name} className='categorie_img' />
                            <Link to={`/catalogue/${categorie.id_categorie}`} className='categorie_titre'>{categorie.name}</Link>          
                             
                        </div>
                    ))}
                </div>
            </div>
            <Footer/>
        </div>
    )
}