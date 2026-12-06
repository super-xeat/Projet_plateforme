import './Navbar.css'
import Recherche from './Recherche'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { FaShoppingCart } from "react-icons/fa";
import { LuCircleUserRound } from "react-icons/lu";
import { AiOutlineMenu } from "react-icons/ai";
import { useState } from 'react';

export default function Navbar() {

    const {profil} = useAuth()
    const [menuOuvert, setMenuOuvert] = useState(false)

    return (
        <header>
            <nav className="navbar" aria-label="Navigation principale">
                
                <button onClick={()=>setMenuOuvert(!menuOuvert)} className='menu_hamburger'
                    aria-label={menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'}
                    aria-expanded={menuOuvert} aria-controls="menu_mobile">
                    <AiOutlineMenu size={20} aria-hidden="true"/>
                </button>

                <div id="menu_mobile" className={`sidebar_accueil ${menuOuvert ? 'ouvert' : ''}`}>
                    <div className="sidebar_accueil1">
                        <Link to={'/'} className='logo_sidebar'>AutoPIECE</Link>
                        <div className="recherche-navbar_sidebar">
                            <Recherche/>
                        </div>
                    </div>
                    <Link to={'/catalogue'} className='navbar_catalogue_sidebar'>catalogue</Link>
                    <Link to={'/panier'} className='sidebar_panier'>
                        panier
                    </Link>
                    {profil ? (
                        <Link  to={ profil?.role === 'admin' ? '/admin' : '/profil'} className='sidebar_profil'>
                            profil
                        </Link> 
                    ) : ( 
                        <Link to={'/login'} className='sidebar_profil'>
                            profil
                        </Link>
                    )}
                </div>

                <div className="navbar1">
                    <Link to={'/'} className='logo'>AutoPIECE</Link>
                    <Link to={'/catalogue'} className='navbar_catalogue'>catalogue</Link>
                </div>
 
                <div className="recherche-navbar">
                    <Recherche/>
                </div>
                
                <div className="navbar2">
                    <Link to={'/panier'} aria-label="Panier">
                        <FaShoppingCart size={25} color='white' aria-hidden="true"/>
                    </Link>
                    {profil ? (
                        <Link  to={ profil?.role === 'admin' ? '/admin' : '/profil'} aria-label="Mon compte">
                            <LuCircleUserRound size={25} color='white' aria-hidden="true"/>
                        </Link> 
                    ) : ( 
                        <Link to={'/login'} aria-label="Se connecter">
                            <LuCircleUserRound size={25} color='white' aria-hidden="true"/>
                        </Link>
                    )}
                </div>
            </nav>
            
        </header>
    )
}