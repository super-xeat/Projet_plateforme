
import { useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import './Footer.css'


export default function Footer() {

    const {getCategorie, listeCategorie} = useAuth()

    useEffect(()=> {
        getCategorie()
    }, []) 

    return(
        <footer>
            <div className='footer'>
                <div className="footer1">
                    <h2>AUTOPIECE</h2>
                    <p>Spécialiste pièces auto depuis 2008. Qualité garantie.</p>
                </div>
                <div className="footer2">
                    <h2>CATALOGUE</h2>
                    <ul>
                        {listeCategorie.map((cate)=> (
                            <li key={cate.id_categorie}>
                                <Link to={`/catalogue/${cate.id_categorie}`} className='footer_catalogue'>
                                    {cate.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="footer3">
                    <h2>AIDE</h2>
                    <ul>
                        <li>Trouver ma pièce</li>
                        <li>Suivi commande</li>
                        <li>Retours</li>
                        <li>Garantie</li>
                    </ul>
                </div>
                <div className="footer4">
                    <h2>SOCIETE</h2>
                    <ul>
                        <li>A propos</li>
                        <li>Recrutement</li>
                        <li>CGV</li>
                        <li>Confidentialité</li>
                    </ul>
                </div>
                <div className="footer5">
                    <h2>NEWSLETTER</h2>
                    <label htmlFor="newsletter_email" className="visuellement_cache">Adresse e-mail pour la newsletter</label>
                    <input id="newsletter_email" type="email" autoComplete="email" placeholder='email'/>
                </div>               
            </div>
            
            <div className="footer6">
                <p>Autopiece SAS</p>
            </div>
        </footer>
    )
}