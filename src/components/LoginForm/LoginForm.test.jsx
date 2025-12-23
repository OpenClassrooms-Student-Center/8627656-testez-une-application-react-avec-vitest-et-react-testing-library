
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { LoginForm } from './LoginForm'

describe('LoginForm', () => {
    it('should render all form fields', () => {
        render(<LoginForm onSubmit={() => { }} />)

        expect(screen.getByLabelText('Email')).toBeInTheDocument()
        expect(screen.getByLabelText('Mot de passe')).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Se connecter' })).toBeInTheDocument()
    })

    it('should show error when submitting empty form', async () => {
        const user = userEvent.setup()
        render(<LoginForm onSubmit={() => { }} />)

        const submitButton = screen.getByRole('button', { name: 'Se connecter' })
        await user.click(submitButton)

        expect(screen.getByRole('alert')).toHaveTextContent('Tous les champs sont obligatoires')
    })

    it('should show error when password is too short', async () => {
        const user = userEvent.setup()
        render(<LoginForm onSubmit={() => { }} />)

        const emailInput = screen.getByLabelText('Email')
        const passwordInput = screen.getByLabelText('Mot de passe')
        const submitButton = screen.getByRole('button', { name: 'Se connecter' })

        await user.type(emailInput, 'test@example.com')
        await user.type(passwordInput, '12345')
        await user.click(submitButton)

        expect(screen.getByRole('alert')).toHaveTextContent('au moins 6 caractères')
    })

    it('should call onSubmit with correct data when form is valid', async () => {
        const user = userEvent.setup()
        const handleSubmit = vi.fn()
        render(<LoginForm onSubmit={handleSubmit} />)

        const emailInput = screen.getByLabelText('Email')
        const passwordInput = screen.getByLabelText('Mot de passe')
        const submitButton = screen.getByRole('button', { name: 'Se connecter' })

        await user.type(emailInput, 'user@example.com')
        await user.type(passwordInput, 'password123')
        await user.click(submitButton)

        expect(handleSubmit).toHaveBeenCalledTimes(1)
        expect(handleSubmit).toHaveBeenCalledWith({
            email: 'user@example.com',
            password: 'password123',
        })
    })

    it('should clear error when user corrects input', async () => {
        const user = userEvent.setup()
        render(<LoginForm onSubmit={() => { }} />)

        // Soumettre un formulaire invalide
        const submitButton = screen.getByRole('button', { name: 'Se connecter' })
        await user.click(submitButton)
        expect(screen.getByRole('alert')).toBeInTheDocument()

        // Corriger et re-soumettre
        const emailInput = screen.getByLabelText('Email')
        const passwordInput = screen.getByLabelText('Mot de passe')

        await user.type(emailInput, 'user@example.com')
        await user.type(passwordInput, 'password123')
        await user.click(submitButton)

        expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    })
})