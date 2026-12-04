
import { useContext, createContext, useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';

const authContext = createContext()

export const useAuth = () => {
    const context = useContext(authContext)
    return context
}


export default function AuthProvider({children}) {

    const [profil, setProfil] = useState(null)

    const [listeCategorie, setListeCategorie] = useState([])
    const [listeMarque, setListeMarque] = useState([])
    const [listeModel, setListeModel] = useState([])
    const [listeAnnees, setListeAnnees] = useState([])
    const [listeVehicule, setListeVehicule] = useState([])

    const [listeFormulaire, setListeFormulaire] = useState([])
    const [loading, setLoading] = useState(true)

    const navigate = useNavigate()

    async function refresh() {
        setLoading(true)
        try {
            const response = await fetch('/api/me', {
                credentials:'include'
            })
            if (response.ok) {
                const data = await response.json()

                setProfil(data.user)
                console.log('vous etes reconnecté', data.user)
                console.log('profil :', profil)
            }
        } catch (error) {
            console.log('erreur :', error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(()=> {
        refresh()
    }, [])

    async function Login(email, password) {
        
        try {
            const response = await fetch('/api/user/login', {
                method: 'POST',
                headers: {'content-type': 'application/json'},
                credentials: 'include',
                body: JSON.stringify({
                    'email': email,
                    'password': password
                })
            })

            if (response.ok) {
                const data = await response.json()
                setProfil(data)
                setLoading(false)
                
                
                if (data.role === 'admin') {
                    navigate('/admin')
                } else {
                    navigate('/profil')
                }
                
            }

        } catch (error) {
            console.log('erreur :', error)
        } finally {
            setLoading(false)
        }
    }

    async function logout() {
        await fetch('/api/user/logout', {
            method: 'POST',
            credentials: 'include'
        })
        setProfil(null)
    }

    async function getCategorie() {
        try {
            const response = await fetch('/api/product/obtenir_categorie', {
                method: 'GET',
            })
            if (response.ok) {
                const data = await response.json()
                setListeCategorie(data.listeCategorie)
            }
        } catch (error) {
            console.log('erreur get_categorie :', error)
        }
    }

    async function getMarque() {
        try {
            const response = await fetch('/api/product/obtenir_marque', {
                method: 'GET',
            })
            if (response.ok) {
                const data = await response.json()
                setListeMarque(data.listeMarque)
            }
        } catch (error) {
            console.log('erreur get_marque :', error)
        }
    }

    async function getModel() {
        try {
            const response = await fetch('/api/product/obtenir_model', {
                method: 'GET',
            })
            if (response.ok) {
                const data = await response.json()
                setListeModel(data.listeModel)
            }
        } catch (error) {
            console.log('erreur get_marque :', error)
        }
    }

    async function getAnnees() {
        try {
            const response = await fetch('/api/product/obtenir_annees', {
                method: 'GET',
            })
            if (response.ok) {
                const data = await response.json()
                setListeAnnees(data.listeAnnees)
            }
        } catch (error) {
            console.log('erreur get_marque :', error)
        }
    }

    async function getVehicule() {
        try {
            const response = await fetch('/api/product/obtenir_vehicule', {
                method: 'GET',
            })
            if (response.ok) {
                const data = await response.json()
                setListeVehicule(data.listeVehicule)
            }
        } catch (error) {
            console.log('erreur get_marque :', error)
        }
    }

    async function ajouterPanier(id_product, quantity, id_user) {
        try {
            const response = await fetch('/api/panier/panier_creation_update', {
                method: 'POST',
                credentials: 'include',
                headers: {'content-type': 'application/json'},
                body: JSON.stringify({
                    id_product: id_product,
                    quantity: quantity,
                    id_user: id_user
                })
            })
            if (response.ok) {
                alert('ajouter au panier')
            }

        } catch (error) {
            console.log('error :', error)
        }
    }
    return(
        <authContext.Provider value={{
            Login, 
            logout,
            profil, 
            getCategorie,
            listeCategorie,
            getMarque,
            listeMarque,
            getModel,
            listeModel,
            getAnnees,
            listeAnnees,
            getVehicule,
            listeVehicule,
            loading,
            setLoading,
            ajouterPanier,
            listeFormulaire,
            setListeFormulaire
            }}>

            {children}
            
        </authContext.Provider>
    )
}