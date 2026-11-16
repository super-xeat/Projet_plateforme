import { useState, useEffect } from "react";
import './register.css'

export default function Register() {

    const [user, setUser] = useState({
        nom: "",
        prenom: "",
        email: "",
        mot_de_passe: "",
        adresse: "",
        pseudo: ""
    })
    const [erreurEmail, setErreurEmail] = useState('')

    // texte@domaine.extension : pas d'espace, un seul @, au moins 2 lettres après le dernier point
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

    function verifierEmail(email) {
        if (email.trim() === '') {
            return "L'adresse e-mail est obligatoire"
        }
        if (!regexEmail.test(email.trim())) {
            return "L'adresse e-mail n'est pas valide (exemple : nom@domaine.fr)"
        }
        return ''
    }

    async function Inscription() {

        try {
            const response = await fetch(`http://localhost:8000/api/user/register`, {
                method: 'POST',
                headers: {'content-type': 'application/json'},
                body: JSON.stringify(user)
            })
            
            if (response.ok) {
                console.log('ok user créer')
            }

        } catch (error) {
            console.log('erreur :', error)
        }
    }

    const handleUser = (e) => {
        setUser({...user, [e.target.name]: e.target.value})
        // le message d'erreur disparaît dès que l'utilisateur corrige son e-mail
        if (e.target.name === 'email' && erreurEmail) {
            setErreurEmail('')
        }
    }

    const handlesubmit = (e) => {
        e.preventDefault()

        const erreur = verifierEmail(user.email)
        if (erreur) {
            setErreurEmail(erreur)
            return // on n'envoie pas la requête si l'e-mail est invalide
        }

        Inscription({...user, email: user.email.trim()})
    }
    return (
        <div className="register">
            <div className="register1">
                <form onSubmit={handlesubmit} className="form_register" noValidate>
                
                    <div className="nom_prenom">
                        <input onChange={handleUser} value={user.nom} type="text" name="nom" placeholder="nom"/>
                        <input onChange={handleUser} value={user.prenom} type="text" name="prenom" placeholder="prenom"/>
                    </div>
                    <input onChange={handleUser} value={user.email} type="email" name="email" placeholder="email"
                        className={erreurEmail ? 'input_erreur' : ''} aria-invalid={erreurEmail ? 'true' : 'false'}/>
                    {erreurEmail && <p className="erreur_register">{erreurEmail}</p>}
                    <input onChange={handleUser} value={user.mot_de_passe} type="password" name="mot_de_passe" placeholder="password"/>
                    <input onChange={handleUser} value={user.adresse} type="text" name="adresse" placeholder="adresse"/>
                    <input onChange={handleUser} value={user.pseudo} type="text" name="pseudo" placeholder="pseudo"/>

                    <div className="btn_register">
                        <button type="submit">envoyer</button>
                    </div>
                </form>
            </div>
        </div>
    )
}