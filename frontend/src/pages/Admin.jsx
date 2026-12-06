import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import AdminCreation from "../components/Admin/AdminCreation"
import AdminCommande from "../components/Admin/AdminCommande"
import Profil from "./Profil"
import { Link } from "react-router-dom"
import AdminSite from "../components/Admin/AdminSite"
import './Admin.css'
import { LuLayoutDashboard } from "react-icons/lu";
import { GoListOrdered } from "react-icons/go";
import { IoIosCreate } from "react-icons/io";
import { RiComputerLine } from "react-icons/ri";
import { AiOutlineMenu } from "react-icons/ai";

export default function Admin() {

    const {profil} = useAuth()
    const [actifPage, setActifPage] = useState('profil')
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="admin">
            <title>Administration · AutoPièce</title>
            <div className={`sidebar ${menuOpen ? 'active' : ''}`}>
                <div className="sidebar2">
                    <h1><strong>Auto</strong>piece</h1>
                    <p>panel admin</p>
                    
                    <hr />
                    
                    <div className="container">
                        <button onClick={()=>{setActifPage('profil'); setMenuOpen(false);}}>
                            <LuLayoutDashboard size={25} className="btn_admin1"/>
                            Profil & tableau de bord
                        </button>
                        <button onClick={()=>{setActifPage('commande'); setMenuOpen(false);}}>
                            <GoListOrdered size={25} className="btn_admin1"/>
                            Gestion des Commande
                        </button>
                        <button onClick={()=>{setActifPage('creation'); setMenuOpen(false);}}>
                            <IoIosCreate size={25} className="btn_admin1"/>
                            gestion création
                        </button>
                        <button onClick={()=>{setActifPage('site'); setMenuOpen(false);}}>
                            <RiComputerLine size={25} className="btn_admin1"/>
                            gestion du site
                        </button>
                    </div>
                </div>

                <Link to={'/'} className="btn retour_site">retour au site</Link>
            </div>
             
            <div className="navbar_admin">
                <button className="menu-burger" onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={menuOpen}>
                    <AiOutlineMenu aria-hidden="true"/>
                </button>
                <h3>Admin/ {actifPage}</h3>
            </div>

            {actifPage === 'profil' && (
                <Profil onMode={'admin'}/>
            )}

            
            {actifPage === 'creation' && (
                <AdminCreation/>
            )}

            
            {actifPage === 'commande' && (
                <AdminCommande/>
            )}

            {actifPage === 'site' && (
                <div>
                    <AdminSite/>
                </div>
            )}

        </div>
    )
}