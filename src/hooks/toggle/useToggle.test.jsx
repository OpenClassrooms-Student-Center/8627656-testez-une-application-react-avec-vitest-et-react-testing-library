import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useToggle } from './useToggle'

// Composant de test
function ToggleComponent() {
    const { value, toggle, setTrue, setFalse } = useToggle()

    return (
        <div>
            <p>Status: {value ? 'ON' : 'OFF'}</p>
            <button onClick={toggle}>Toggle</button>
            <button onClick={setTrue}>Set True</button>
            <button onClick={setFalse}>Set False</button>
        </div>
    )
}

describe('useToggle', () => {
    it('should start with false by default', () => {
        render(<ToggleComponent />)
        expect(screen.getByText('Status: OFF')).toBeInTheDocument()
    })

    it('should toggle the value', async () => {
        const user = userEvent.setup()
        render(<ToggleComponent />)

        const toggleButton = screen.getByRole('button', { name: 'Toggle' })

        await user.click(toggleButton)
        expect(screen.getByText('Status: ON')).toBeInTheDocument()

        await user.click(toggleButton)
        expect(screen.getByText('Status: OFF')).toBeInTheDocument()
    })

    it('should set value to true', async () => {
        const user = userEvent.setup()
        render(<ToggleComponent />)

        const setTrueButton = screen.getByRole('button', { name: 'Set True' })
        await user.click(setTrueButton)

        expect(screen.getByText('Status: ON')).toBeInTheDocument()
    })

    it('should set value to false', async () => {
        const user = userEvent.setup()
        render(<ToggleComponent />)

        // D'abord on met à true
        const setTrueButton = screen.getByRole('button', { name: 'Set True' })
        await user.click(setTrueButton)

        // Puis on met à false
        const setFalseButton = screen.getByRole('button', { name: 'Set False' })
        await user.click(setFalseButton)

        expect(screen.getByText('Status: OFF')).toBeInTheDocument()
    })
})