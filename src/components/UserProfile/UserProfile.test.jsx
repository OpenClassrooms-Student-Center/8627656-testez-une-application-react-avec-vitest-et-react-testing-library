import { describe, it, expect } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { server } from '../../test/mocks/server'
import { UserProfile } from './UserProfile'

describe('UserProfile', () => {
    it('should show loading state initially', () => {
        render(<UserProfile userId={1} />)

        expect(screen.getByTestId('loading')).toBeInTheDocument()
    })

    it('should display user data after successful fetch', async () => {
        render(<UserProfile userId={1} />)

        // Attendre que le chargement soit terminé
        await waitFor(() => {
            expect(screen.queryByTestId('loading')).not.toBeInTheDocument()
        })

        // Vérifier que les données sont affichées
        expect(screen.getByText('John Doe')).toBeInTheDocument()
        expect(screen.getByText(/john@example.com/)).toBeInTheDocument()
        expect(screen.getByText(/Paris/)).toBeInTheDocument()
    })

    it('should display error message when fetch fails', async () => {
        // Surcharger le handler pour ce test spécifique
        server.use(
            http.get('/api/users/:id', () => {
                return new HttpResponse(null, { status: 404 })
            })
        )

        render(<UserProfile userId={999} />)

        // Attendre que l'erreur s'affiche
        await waitFor(() => {
            expect(screen.getByRole('alert')).toHaveTextContent('Utilisateur non trouvé')
        })
    })

    it('should fetch new user when userId changes', async () => {
        const { rerender } = render(<UserProfile userId={1} />)

        // Attendre le premier chargement
        await waitFor(() => {
            expect(screen.getByText('John Doe')).toBeInTheDocument()
        })

        // Changer de mock pour le prochain appel
        server.use(
            http.get('/api/users/:id', ({ params }) => {
                return HttpResponse.json({
                    id: parseInt(params.id),
                    name: 'Jane Smith',
                    email: 'jane@example.com',
                    city: 'Lyon',
                })
            })
        )

        // Rerender avec un nouveau userId
        rerender(<UserProfile userId={2} />)

        // Vérifier que les nouvelles données s'affichent
        await waitFor(() => {
            expect(screen.getByText('Jane Smith')).toBeInTheDocument()
            expect(screen.getByText(/jane@example.com/)).toBeInTheDocument()
        })
    })
})