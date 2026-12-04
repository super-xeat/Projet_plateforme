export const envoyerErreur = (res, error) => {
    if (error?.status) {
        return res.status(error.status).json({ message: error.message })
    }
    console.error('erreur serveur :', error)
    return res.status(500).json({ message: 'erreur serveur' })
}
