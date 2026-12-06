import { useState, useEffect } from 'react'
import './AdminCommande.css'



export default function AdminCommande() {

    const [commande, setCommande] = useState([])
    

    async function obtenirCommande() {
        try {
            const response = await fetch('/api/admin/obtenir_commande', {
                method: 'GET',
                credentials: 'include'
            })

            if (response.ok) {
                const data = await response.json()
                setCommande(data.commande)
            }

        } catch (error) {
            console.log('error :', error)
        }
    }

    async function modifyCommande(statut, id_commande) {
        try {
            const response = await fetch(`/api/admin/modify_commande/${id_commande}`, {
                method: 'PATCH',
                credentials: 'include',
                headers: {'content-type': 'application/json'},
                body: JSON.stringify({
                    statut
                })
            })
            if (response.ok) {
                alert('statut modifié')
                obtenirCommande()
            }
        } catch (error) {
            console.log('error :', error)
        }
    }

    useEffect(()=> {
        obtenirCommande()
    }, [])


    return (
        <div className="Admin_commande">
            <h1 className='commande_titre'>Admin commande</h1>
            
            <table>
                <thead className='tableau_commande'>
                    <tr>
                        <th>commande</th>
                        <th>Date</th>
                        <th>Client</th>
                        <th>Total</th>
                        <th>Statut</th>
                    </tr>
                </thead>
                <tbody>
                    {commande && commande.map((c)=> (
                        <tr key={c.id_commande}>
                            <td>{c.id_commande}</td>
                            <td>{c.date}</td>
                            <td>{c.nom} - {c.email}</td>
                            <td>
                                <select
                                    className='select_commande'
                                    aria-label={`Statut de la commande ${c.id_commande}`}
                                    value={c.statut}
                                    onChange={(e) => modifyCommande(e.target.value, c.id_commande)}
                                >
                                    <option value="en cours">En cours</option>
                                    <option value="expédié">Expédié</option>
                                    <option value="livré">Livré</option>
                                </select>
                            </td>
                            <td>{c.montant_total}</td>
                        </tr>
                    ))}
                </tbody>
                <tfoot>

                </tfoot>
            </table>
        </div> 
    )
}