import { useState, useEffect } from 'react'

export function UserProfile({ userId }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function fetchUser() {
            try {
                setLoading(true)
                setError(null)

                const response = await fetch(`/api/users/${userId}`)

                if (!response.ok) {
                    throw new Error('Utilisateur non trouvé')
                }

                const data = await response.json()
                setUser(data)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchUser()
    }, [userId])

    if (loading) {
        return <div data-testid="loading">Chargement...</div>
    }

    if (error) {
        return <div role="alert">Erreur : {error}</div>
    }

    return (
        <div>
            <h2>{user.name}</h2>
            <p>Email : {user.email}</p>
            <p>Ville : {user.city}</p>
        </div>
    )
}