import { useState } from 'react'

export function Counter({ initialValue = 0, step = 1 }) {
    const [count, setCount] = useState(initialValue)

    return (
        <div>
            <h2>Compteur : {count}</h2>
            <button onClick={() => setCount(count + step)}>
                Incrémenter
            </button>
            <button onClick={() => setCount(count - step)}>
                Décrémenter
            </button>
            <button onClick={() => setCount(initialValue)}>
                Réinitialiser
            </button>
        </div>
    )
}