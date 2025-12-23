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
]