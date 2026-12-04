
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
            <form onSubmit={handleSubmit} className="formulaire_login">
                <input onChange={(e)=>setEmail(e.target.value)} type="text" value={email} placeholder="email"/>
                <input onChange={(e)=>setPassword(e.target.value)} type="password" value={password} placeholder="password"/>
                <button type="submit">envoyer</button>
                <p>Si vous n'avez pas de compte cliquez <Link to={'/register'} 
                    style={{color:'grey'}}>ici</Link></p>
            </form>

            
        </div>
    )
}