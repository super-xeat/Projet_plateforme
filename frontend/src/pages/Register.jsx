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
            <title>Créer un compte · AutoPièce</title>
            <div className="register1">
                <form onSubmit={handleSubmit} className="form_register" noValidate>
                    <h1 className="titre_formulaire">Créer un compte</h1>
                    <p className="mention_obligatoire">Tous les champs sont obligatoires.</p>

                    <div className="nom_prenom">
                        <div className="champ">
                            <label htmlFor="register_nom">Nom</label>
                            <input id="register_nom" onChange={handleUser} value={user.nom} type="text" name="nom" autoComplete="family-name" required/>
                        </div>
                        <div className="champ">
                            <label htmlFor="register_prenom">Prénom</label>
                            <input id="register_prenom" onChange={handleUser} value={user.prenom} type="text" name="prenom" autoComplete="given-name" required/>
                        </div>
                    </div>
                    <div className="champ">
                        <label htmlFor="register_email">Adresse e-mail (exemple : nom@domaine.fr)</label>
                        <input id="register_email" onChange={handleUser} value={user.email} type="email" name="email" autoComplete="email" required
                            className={erreurEmail ? 'input_erreur' : ''} aria-invalid={erreurEmail ? 'true' : 'false'}
                            aria-describedby={erreurEmail ? 'register_erreur_email' : undefined}/>
                        {erreurEmail && <p id="register_erreur_email" className="erreur_register" role="alert">{erreurEmail}</p>}
                    </div>
                    <div className="champ">
                        <label htmlFor="register_mdp">Mot de passe</label>
                        <input id="register_mdp" onChange={handleUser} value={user.mot_de_passe} type="password" name="mot_de_passe" autoComplete="new-password" required/>
                    </div>
                    <div className="champ">
                        <label htmlFor="register_adresse">Adresse postale</label>
                        <input id="register_adresse" onChange={handleUser} value={user.adresse} type="text" name="adresse" autoComplete="street-address" required/>
                    </div>
                    <div className="champ">
                        <label htmlFor="register_pseudo">Pseudo</label>
                        <input id="register_pseudo" onChange={handleUser} value={user.pseudo} type="text" name="pseudo" autoComplete="nickname" required/>
                    </div>

                    <div className="btn_register">
                        <button type="submit">Créer mon compte</button>
                    </div>
                </form>
            </div>
        </div>
    )
}