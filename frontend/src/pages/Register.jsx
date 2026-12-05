import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './Register.css'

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
    const navigate = useNavigate()

    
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

    async function inscription(donnees) {

        try {
            const response = await fetch(`/api/user/register`, {
                method: 'POST',
                headers: {'content-type': 'application/json'},
                body: JSON.stringify(donnees)
            })

            if (response.ok) {
                alert('Votre compte a bien été créé. Vous pouvez maintenant vous connecter.')
                navigate('/login')
                return
            }

            // 409 e-mail déjà utilisé, 400 champ manquant, 429 trop d'inscriptions : le serveur envoie le message
            const data = await response.json().catch(() => ({}))
            alert(data.message || "L'inscription a échoué, veuillez réessayer.")

        } catch (error) {
            console.log('erreur :', error)
            alert('Le serveur est injoignable, veuillez réessayer plus tard.')
        }
    }

    const handleUser = (e) => {
        setUser({...user, [e.target.name]: e.target.value})
        if (e.target.name === 'email' && erreurEmail) {
            setErreurEmail('')
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const erreur = verifierEmail(user.email)
        if (erreur) {
            setErreurEmail(erreur)
            return
        }

        inscription({...user, email: user.email.trim()})
    }
    return (
        <div className="register">
            <div className="register1">
                <form onSubmit={handleSubmit} className="form_register" noValidate>
                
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