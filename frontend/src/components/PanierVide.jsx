
import { Link } from "react-router-dom"

export default function PanierVide() {

    return(
        <div>
            <title>Panier vide · AutoPièce</title>
            <h1>Votre panier est vide</h1>
            <Link to={'/catalogue'}>Retourner au catalogue</Link>
        </div>
    )
}