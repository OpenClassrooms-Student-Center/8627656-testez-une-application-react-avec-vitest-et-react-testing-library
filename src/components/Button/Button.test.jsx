import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Button } from './Button'

describe('Button', () => {
    it('should render without crashing', () => {
        render(<Button>Click me</Button>)

        const button = screen.getByRole('button')
        expect(button).toBeInTheDocument()
    })

    it('should display the correct text', () => {
        render(<Button>Mon bouton</Button>)

        expect(screen.getByText('Mon bouton')).toBeInTheDocument()
    })

    it('should apply the primary variant by default', () => {
        render(<Button>Primary</Button>)

        const button = screen.getByRole('button')
        expect(button).toHaveStyle({ backgroundColor: '#007bff' })
    })

    it('should apply the danger variant when specified', () => {
        render(<Button variant="danger">Delete</Button>)

        const button = screen.getByRole('button')
        expect(button).toHaveStyle({ backgroundColor: '#dc3545' })
    })
})
