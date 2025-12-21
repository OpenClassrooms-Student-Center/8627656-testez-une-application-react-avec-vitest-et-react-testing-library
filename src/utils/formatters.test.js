import { describe, it, expect } from 'vitest'
import { formatPrice, formatListItem } from './formatters'

describe('formatPrice', () => {
    it('should format a price correctly', () => {
        const result = formatPrice(19.99)
        expect(result).toBe('19,99 €')
    })

    it('should add two decimals if needed', () => {
        const result = formatPrice(20)
        expect(result).toBe('20,00 €')
    })

    it('should handle decimals correctly', () => {
        const result = formatPrice(9.5)
        expect(result).toBe('9,50 €')
    })
})

describe('formatListItem', () => {
    it('should add a comma to an item that is not the last', () => {
        const result = formatListItem('React', 0, 3)
        expect(result).toBe('React,')
    })

    it('should not add a comma to the last item', () => {
        const result = formatListItem('TypeScript', 2, 3)
        expect(result).toBe('TypeScript')
    })
})
