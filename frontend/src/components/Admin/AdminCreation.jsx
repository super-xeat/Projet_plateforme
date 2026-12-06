import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import './AdminCreation.css';
import AjoutProduit from "./AjoutProduit";
import { IoIosArrowDown } from "react-icons/io";
import { IoClose } from "react-icons/io5";


export default function AdminCreation() {

    const [annees, setAnnees] = useState('')
    const [marque, setMarque] = useState('')
    const [model, setModel] = useState('')
    const [idMarque, setIdMarque] = useState('')

    const [idModel, setIdModel] = useState('')
    const [nameVoiture, setNameVoiture] = useState('')
    const [idAnnees, setIdAnnees] = useState('')

    const [ajoutProduit, setAjoutProduit] = useState(false)

    const [ouvert, setOuvert] = useState({
        annees: false,
        marque: false,
        model: false,
        vehicule: false
    })

    const {getMarque, 
        listeMarque, 
        getModel, 
        listeModel, 
        getAnnees, 
        listeAnnees,
        listeVehicule
      } = useAuth()


    useEffect(()=> {
        getMarque()
        getModel()
        getAnnees()
    }, [])

    function toggle(nom) {
        setOuvert({...ouvert, [nom]: !ouvert[nom]})
    }

    async function creationAnnees(annees) {
        try {
            const response = await fetch('/api/admin/creation_annees', {
                method: 'POST',
                headers: {'content-type': 'application/json'},
                credentials: 'include',
                body: JSON.stringify({
                    annees: annees
                })
            })

            if (response.ok) {
                alert('nouvelle annees créer')
            }
        } catch (error) {
            console.error('error :', error)
        }
    }


    async function creationMarque(marque) {
        try {
            const response = await fetch('/api/admin/creation_marque', {
                method: 'POST',
                headers: {'content-type': 'application/json'},
                credentials:'include',
                body: JSON.stringify({
                    marque: marque
                })
            })

            if (response.ok) {
                alert('nouvelle marque créer')
            }
        } catch (error) {
            console.error('error :', error)
        }
    }

    async function creationModel(model, idMarque) {
        try {
            const response = await fetch('/api/admin/creation_model', {
                method: 'POST',
                credentials: 'include',
                headers: {'content-type': 'application/json'},
                body: JSON.stringify({
                    model: model,
                    id_marque: idMarque
                })
            })

            if (response.ok) {
                alert('nouveau model créer')
            }
        } catch (error) {
            console.error('error :', error)
        }
    }

    async function creationVehicule(namevoiture, idModel, idAnnees) {

        try {
            const response = await fetch('/api/admin/creation_vehicule', {
                method: 'POST',
                headers: {'content-type':'application/json'},
                credentials: 'include',
                body: JSON.stringify({
                    name: namevoiture,
                    id_model: idModel,
                    id_annees: idAnnees
                })
            })

            if (response.ok) {
                alert('nouveau véhicule créer')
            }
        } catch (error) {
            console.error('erreur :', error)
        }
    }

    const handleSubmit = (e, value) => {
        
        e.preventDefault()
        if (value === 'annees') { creationAnnees(annees); setAnnees('')}
        if (value === 'marque') { creationMarque(marque); setMarque('')}
    }

    const handleModel = (e) => {
        
        if (!model || !idMarque) {
            alert('il manque un champs')
        } else {
            e.preventDefault()
            creationModel(model, idMarque)
            setModel('')
            setIdMarque('')
        }
    }

    const handleVehicule = (e) => {

        if (!nameVoiture || !idModel || !idAnnees) {
            alert('il manque un champs')
        } else {
            e.preventDefault()
            creationVehicule(nameVoiture, idModel, idAnnees)
            setNameVoiture('')
            setIdAnnees('')
            setIdModel('')
        }
    }


    return(
        <div className="Admin_creation">

            <div className="conteneur1">
                <h1>Section création</h1>
                <p>Ajouter des données dans votre bdd ou dans votre catalogue</p>
            </div>
            
            {ajoutProduit === true ? (
                <div className="admin_creation_ajout_product">
                    <AjoutProduit onButton={setAjoutProduit}/>                  
                </div>
            ) : (
                <button onClick={()=>setAjoutProduit(true)} className="button1">
                    Ajouter un produit
                </button>
            )}

            <div className="forms-grid">
                <form onSubmit={(e) => handleSubmit(e, 'annees')}>
                    <div className="input-group">
                        <input 
                            onChange={(e) => setAnnees(e.target.value)} 
                            value={annees} 
                            type="text" 
                            aria-label="Année à ajouter" 
                            placeholder="Ex: 2024" 
                        />
                        <button 
                            type="button" 
                            className="btn-icon" 
                            onClick={() => toggle('annees')}
                            aria-label="Afficher la liste des années"
                            aria-expanded={!!ouvert.annees}
                        >
                        {ouvert.annees ? <IoClose aria-hidden="true"/> : <IoIosArrowDown aria-hidden="true"/>}
                        </button>
                        <button type="submit" className="btn-submit">Ajouter l'année</button>
                    </div>
                    {ouvert.annees && (
                        <ul className="items-list">
                        {listeAnnees.map((item) => (
                            <li key={item.id_annees}>{item.name}</li>
                        ))}
                        </ul>
                    )}

                    
                </form>

                <form onSubmit={(e)=>handleSubmit(e, 'marque')}>
                    <div className="input-group">
                        <input onChange={(e)=>setMarque(e.target.value)} value={marque} type="text" aria-label="Marque à ajouter" placeholder="ajouter une marque"/>
                        <button 
                            type="button" 
                            className="btn-icon" 
                            onClick={() => toggle('marque')}
                            aria-label="Afficher la liste des marques"
                            aria-expanded={!!ouvert.marque}
                        >
                            {ouvert.marque ? <IoClose aria-hidden="true"/> : <IoIosArrowDown aria-hidden="true"/>}
                        </button>
                        <button type="submit" className="btn-submit">Ajouter une marque</button>

                    </div>
                    {ouvert.marque && (
                        <ul className="items-list">
                        {listeMarque.map((item) => (
                            <li key={item.id_marque}>{item.name}</li>
                        ))}
                        </ul>
                    )}
                    
                    
                </form>

                <form onSubmit={handleModel}>
                    <div className="input-group">
                        <input onChange={(e)=>setModel(e.target.value)} value={model} type="text" aria-label="Modèle à ajouter" placeholder="ajouter un modèle"/>
                        <select onChange={(e)=>setIdMarque(e.target.value)} value={idMarque} className="admin-select" aria-label="Marque du modèle">
                            {listeMarque?.map((marque)=> (
                                <option value={marque.id_marque} key={marque.id_marque}>{marque.name}</option>
                            ))}
                        </select>
                        <button type="submit" className="btn-submit">Ajouter un model</button>
                    </div>
                </form>

                <form onSubmit={handleVehicule}>
                    <div className="input-group">
                        <input onChange={(e)=>setNameVoiture(e.target.value)} type="text" value={nameVoiture} aria-label="Motorisation" placeholder="Ex: 2.0 HDi 150ch"/>

                        <select onChange={(e)=>setIdModel(e.target.value)} value={idModel} className="admin-select" aria-label="Modèle du véhicule">
                            {listeModel.map((model)=> (
                                <option key={model.id_model} value={model.id_model}>
                                    {model.marque_name} {model.model_name} 
                                </option>
                            ))}
                        </select>
                        <select onChange={(e)=>setIdAnnees(e.target.value)} value={idAnnees} className="admin-select" aria-label="Année du véhicule">
                            {listeAnnees.map((annees)=>(
                                <option value={annees.id_annees} key={annees.id_annees}>
                                    {annees.name}
                                </option>
                            ))}
                        </select>
                        
                        <button type="submit" className="btn-submit">soumettre</button>
                    </div>
                </form>
            </div>
        </div>
    )
}