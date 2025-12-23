import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Counter } from './Counter'

describe('Counter', () => {
    // Test de base nous vérifions que le compteur affiche bien la valeur initiale
    it('should display the initial value', () => {
        render(<Counter initialValue={5} />)

        expect(screen.getByText('Compteur : 5')).toBeInTheDocument()
    })

    // Test d'incrémentation nous vérifions que le compteur s'incrémente correctement   
    it('should increment the counter when clicking increment button', async () => {
        const user = userEvent.setup()
        render(<Counter />)

        const incrementButton = screen.getByRole('button', { name: 'Incrémenter' })

        await user.click(incrementButton)
        expect(screen.getByText('Compteur : 1')).toBeInTheDocument()

        await user.click(incrementButton)
        expect(screen.getByText('Compteur : 2')).toBeInTheDocument()
    })

    // Test de décrémentation nous vérifions que le compteur s'incrémente correctement   
    it('should decrement the counter when clicking decrement button', async () => {
        const user = userEvent.setup()
        render(<Counter initialValue={5} />)

        const decrementButton = screen.getByRole('button', { name: 'Décrémenter' })

        await user.click(decrementButton)
        expect(screen.getByText('Compteur : 4')).toBeInTheDocument()
    })

    // Test de réinitialisation nous vérifions que le compteur s'incrémente correctement   
    it('should reset to initial value when clicking reset button', async () => {
        const user = userEvent.setup()
        render(<Counter initialValue={10} />)

        // Incrémenter plusieurs fois
        const incrementButton = screen.getByRole('button', { name: 'Incrémenter' })
        await user.click(incrementButton)
        await user.click(incrementButton)
        expect(screen.getByText('Compteur : 12')).toBeInTheDocument()

        // Réinitialiser
        const resetButton = screen.getByRole('button', { name: 'Réinitialiser' })
        await user.click(resetButton)
        expect(screen.getByText('Compteur : 10')).toBeInTheDocument()
    })

    // Test de step nous vérifions que le compteur s'incrémente correctement   
    it('should use custom step value', async () => {
        const user = userEvent.setup()
        render(<Counter step={5} />)

        const incrementButton = screen.getByRole('button', { name: 'Incrémenter' })

        await user.click(incrementButton)
        expect(screen.getByText('Compteur : 5')).toBeInTheDocument()
    })
})