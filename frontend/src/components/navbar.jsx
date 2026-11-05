import './navbar.css'
import Recherche from './recherche'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/authcontexte'
import { FaShoppingCart } from "react-icons/fa";
import { LuCircleUserRound } from "react-icons/lu";
import { AiOutlineMenu } from "react-icons/ai";
import { useState } from 'react';

export default function Navbar() {

    const {profil} = useAuth()
    const [menuOuvert, setmenuOuvert] = useState(false)

    return (
        <div>
            <div className="navbar">
                
                <button onClick={()=>setmenuOuvert(!menuOuvert)} className='menu_hamburger'>
                    <AiOutlineMenu size={20}/>
                </button>

                <div className={`sidebar_accueil ${menuOuvert ? 'ouvert' : ''}`}>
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
                    <Link to={'/panier'}>
                        <FaShoppingCart size={25} color='white'/>
                    </Link>
                    {profil ? (
                        <Link  to={ profil?.role === 'admin' ? '/admin' : '/profil'}>
                            <LuCircleUserRound size={25} color='white'/>
                        </Link> 
                    ) : ( 
                        <Link to={'/login'}>
                            <LuCircleUserRound size={25} color='white'/>
                        </Link>
                    )}
                </div>
            </div>
            
        </div>
    )
}