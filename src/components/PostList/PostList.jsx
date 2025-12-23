import { useState, useEffect } from 'react'

export default function PostList() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        fetchPosts()
    }, [])

    const fetchPosts = async () => {
        try {
            setLoading(true)
            setError(null)
            const response = await fetch('/api/posts')
            if (!response.ok) {
                throw new Error('Erreur lors du chargement des articles')
            }
            const data = await response.json()
            setPosts(data)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (id) => {
        try {
            const response = await fetch(`/api/posts/${id}`, {
                method: 'DELETE'
            })
            if (!response.ok) {
                throw new Error('Erreur lors de la suppression')
            }
            setPosts(posts.filter(post => post.id !== id))
        } catch (err) {
            setError(err.message)
        }
    }

    if (loading) return <div data-testid="loading">Chargement...</div>
    if (error) return <div role="alert">{error}</div>

    return (
        <div>
            <h2>Liste des articles</h2>
            <ul>
                {posts.map(post => (
                    <li key={post.id}>
                        <h3>{post.title}</h3>
                        <p>{post.body}</p>
                        <button onClick={() => handleDelete(post.id)}>Supprimer</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}
