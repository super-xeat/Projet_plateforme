
import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import { Link } from "react-router-dom"
import './Login.css'


export default function Login() {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const {Login} = useAuth()

    const handleSubmit = (e) => {
        e.preventDefault()
        Login(email, password)
        setEmail("")
        setPassword("")
    }

    return(
        <div className="login">
            <title>Connexion · AutoPièce</title>
            <form onSubmit={handleSubmit} className="formulaire_login">
                <h1 className="titre_formulaire">Connexion</h1>
                <div className="champ">
                    <label htmlFor="login_email">Adresse e-mail</label>
                    <input id="login_email" onChange={(e)=>setEmail(e.target.value)} type="email" value={email}
                        placeholder="email" autoComplete="email" required/>
                </div>
                <div className="champ">
                    <label htmlFor="login_password">Mot de passe</label>
                    <input id="login_password" onChange={(e)=>setPassword(e.target.value)} type="password" value={password}
                     placeholder="mot de passe"   autoComplete="current-password" required/>
                </div>
                <button type="submit">Se connecter</button>
                <p>Pas encore de compte ? <Link to={'/register'} className="lien_formulaire">Créer un compte</Link></p>
            </form>

            
        </div>
    )
}