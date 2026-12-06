import './Recherche.css'
import { useState } from 'react';
import { FaSearch } from "react-icons/fa";
import { useNavigate } from 'react-router-dom'


export default function Recherche() {

    const [recherche, setRecherche] = useState('')
    const navigate = useNavigate()

    
    function handleSubmit(e) {
        e.preventDefault()
        const terme = recherche.trim()
        navigate(`/catalogue?valeur=${encodeURIComponent(terme)}&page=1`)
    }
  
    return (
        <div className='recherche'>
            
            <form onSubmit={handleSubmit} className='form_recherche' role="search">
                <input type="search" placeholder='rechercher' aria-label="Rechercher une pièce" onChange={(e)=>setRecherche(e.target.value)}/>
                <button type='submit' className='navbar_recherche' aria-label="Lancer la recherche">
                    <FaSearch size={20} color='white' aria-hidden="true"/>
                </button>
            </form>
    
        </div>
    )
} 