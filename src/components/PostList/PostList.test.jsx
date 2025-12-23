import { describe, it, expect } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { server } from '../../test/mocks/server'
import PostList from './PostList'

describe('PostList', () => {
    it('should show loading state initially', () => {
        render(<PostList />)
        expect(screen.getByTestId('loading')).toBeInTheDocument()
    })

    it('should display posts after successful fetch', async () => {
        render(<PostList />)

        await waitFor(() => {
            expect(screen.queryByTestId('loading')).not.toBeInTheDocument()
        })

        expect(screen.getByText('Article 1')).toBeInTheDocument()
        expect(screen.getByText('Article 2')).toBeInTheDocument()
        expect(screen.getByText('Article 3')).toBeInTheDocument()
    })

    it('should display error message when fetch fails', async () => {
        server.use(
            http.get('/api/posts', () => {
                return new HttpResponse(null, { status: 500 })
            })
        )

        render(<PostList />)

        await waitFor(() => {
            expect(screen.getByRole('alert')).toHaveTextContent('Erreur lors du chargement des articles')
        })
    })

    it('should delete a post', async () => {
        const user = userEvent.setup()
        render(<PostList />)

        await waitFor(() => {
            expect(screen.getByText('Article 1')).toBeInTheDocument()
        })

        const deleteButtons = screen.getAllByText('Supprimer')
        await user.click(deleteButtons[0])

        await waitFor(() => {
            expect(screen.queryByText('Article 1')).not.toBeInTheDocument()
        })

        expect(screen.getByText('Article 2')).toBeInTheDocument()
    })
})
