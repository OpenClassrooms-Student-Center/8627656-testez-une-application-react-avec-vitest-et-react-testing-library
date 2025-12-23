import { http, HttpResponse } from 'msw'

export const handlers = [
    // Simuler GET /api/users/:id
    http.get( // 1 - Définition de la méthode HTTP
        '/api/users/:id', // 2 - Définition de la route
        ({ params }) => { // 3 - Définition de la fonction de traitement
            const { id } = params // 4 - Récupération des paramètres de la route

            // Simuler une réponse réussie
            return HttpResponse.json({
                id: parseInt(id),
                name: 'John Doe',
                email: 'john@example.com',
                city: 'Paris',
            })
        }),

    // Simuler GET /api/posts
    http.get('/api/posts', () => {
        return HttpResponse.json([
            { id: 1, title: 'Article 1', body: 'Contenu article 1' },
            { id: 2, title: 'Article 2', body: 'Contenu article 2' },
            { id: 3, title: 'Article 3', body: 'Contenu article 3' },
        ])
    }),

    // Simuler DELETE /api/posts/:id
    http.delete('/api/posts/:id', ({ params }) => {
        const { id } = params
        return HttpResponse.json({
            id: parseInt(id),
            deleted: true
        })
    })
]