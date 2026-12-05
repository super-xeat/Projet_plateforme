
import { create_user, 
    find_user, 
    Login, 
    User_all,
    obtenir_user,
    update_user
 } from "../models/user.js";

import jwt from 'jsonwebtoken';
import cookieParser from 'cookie-parser';
import bcrypt from 'bcrypt'


export const UserService_create = async(nom, prenom, email, mdp, adresse, pseudo) => {
 
    const user_trouver = await find_user(email)
    if (user_trouver) {
        throw {status: 409, 'message': 'utilisateur déjà existant'}
        
    } else {
        const mot_de_passe = await bcrypt.hash(mdp, 10)
        const userid = await create_user(nom, prenom, email, mot_de_passe, adresse, "client", pseudo)
        return userid
    }
}


export const Login_service = async(email, password) => {

    if (!email || !password) {
        throw {status: 400, 'message': 'il manque un champs'}
    }
    
    const user_result = await Login(email)
    
    // mysql2 renvoie un tableau : vide si l'e-mail est inconnu
    if (!user_result || user_result.length === 0) {
        throw {status: 401, 'message': 'problème identifiant'}
    }
    
    const user = user_result[0]
    const mot_de_passe = await bcrypt.compare(password, user.mot_de_passe)
    if (!mot_de_passe) {
        throw {status: 401, 'message': 'erreur identifiant'}
    }
    
    const token = jwt.sign(
 
        { "id": user.id_user, "role": user.role },
        process.env.SECRET_KEY,
        {expiresIn: '3h'}
    )
    
    
    return {user, token}
}


export const User_all_service = async() => {

    const users = await User_all()
    if (users.length === 0) {
        throw {status: 404, 'message':'liste de user vide'}
    }

    return users
}

export const obtenir_user_service = async(id_user) => {
    if (!id_user) {
        throw {status: 400, 'message': 'user inexistant'}
    }
    const user = await obtenir_user(id_user)
    return user
}

export const update_user_service = async(body, id_user) => {

    if (!body) {
        throw {status: 400, 'message': 'body inexistant'}
    }

    if (!id_user) {
        throw {status: 400, 'message': 'user inexistant'}
    }
    const user_update = await update_user(body, id_user)

    return user_update
}