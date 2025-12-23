import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TodoList from './TodoList'

describe('TodoList', () => {
    it('should add a task', async () => {
        const user = userEvent.setup()
        render(<TodoList />)

        const input = screen.getByPlaceholderText('Add a new task')
        const addButton = screen.getByRole('button', { name: 'Add' })

        await user.type(input, 'New Task')
        await user.click(addButton)

        expect(screen.getByText('New Task')).toBeInTheDocument()
    })

    it('should check a task', async () => {
        const user = userEvent.setup()
        render(<TodoList />)

        // Nous commencerons par ajouter une tâche avec user.type qui simule une entrée utilisateur
        const input = screen.getByPlaceholderText('Add a new task')
        const addButton = screen.getByRole('button', { name: 'Add' })
        await user.type(input, 'Task to check')
        await user.click(addButton)

        // Puis nous allons cocher la tâche avec user.click qui simule un clic utilisateur
        const checkbox = screen.getByRole('checkbox')
        await user.click(checkbox)

        expect(checkbox).toBeChecked()
        // Vérifions si le texte a le style line-through (détail d'implémentation, mais bon à vérifier)
        const taskText = screen.getByText('Task to check')
        expect(taskText).toHaveStyle({ textDecoration: 'line-through' })
    })

    it('should delete a task', async () => {
        const user = userEvent.setup()
        render(<TodoList />)

        // Nous commencerons par ajouter une tâche avec user.type qui simule une entrée utilisateur
        const input = screen.getByPlaceholderText('Add a new task')
        const addButton = screen.getByRole('button', { name: 'Add' })
        await user.type(input, 'Task to delete')
        await user.click(addButton)

        expect(screen.getByText('Task to delete')).toBeInTheDocument()

        // Puis nous allons supprimer la tâche avec user.click qui simule un clic utilisateur
        const deleteButton = screen.getByRole('button', { name: 'Delete' })
        await user.click(deleteButton)

        expect(screen.queryByText('Task to delete')).not.toBeInTheDocument()
    })

    it('should correctly update active tasks counter', async () => {
        const user = userEvent.setup()
        render(<TodoList />)

        const input = screen.getByPlaceholderText('Add a new task')
        const addButton = screen.getByRole('button', { name: 'Add' })

        // États initiaux
        expect(screen.getByText('Active tasks: 0')).toBeInTheDocument()

        // Ajout de la tâche 1
        await user.type(input, 'Task 1')
        await user.click(addButton)
        expect(screen.getByText('Active tasks: 1')).toBeInTheDocument()

        // Ajout de la tâche 2
        await user.type(input, 'Task 2')
        await user.click(addButton)
        expect(screen.getByText('Active tasks: 2')).toBeInTheDocument()

        // Cocher la tâche 1
        const checkboxes = screen.getAllByRole('checkbox')
        await user.click(checkboxes[0])
        expect(screen.getByText('Active tasks: 1')).toBeInTheDocument()

        // Supprimer la tâche 2
        const deleteButtons = screen.getAllByRole('button', { name: 'Delete' })
        await user.click(deleteButtons[1]) // Delete the second task (which is active)
        expect(screen.getByText('Active tasks: 0')).toBeInTheDocument()

        // Vérifions la logique:
        // 1. Ajout de la tâche 1 -> Actif: 1
        // 2. Ajout de la tâche 2 -> Actif: 2
        // 3. Cocher la tâche 1 -> Actif: 1 (la tâche 2 est active)
        // 4. Supprimer la tâche 2 -> Actif: 0 (la tâche 1 est cochée, donc non active)

        // En fait, faisons-le plus simple pour suivre
    })

    it('should update active tasks counter when adding, checking and deleting', async () => {
        const user = userEvent.setup()
        render(<TodoList />)

        const input = screen.getByPlaceholderText('Add a new task')
        const addButton = screen.getByRole('button', { name: 'Add' })

        // Ajout de la tâche 1
        await user.type(input, 'Task 1')
        await user.click(addButton)
        expect(screen.getByText('Active tasks: 1')).toBeInTheDocument()

        // Ajout de la tâche 2
        await user.type(input, 'Task 2')
        await user.click(addButton)
        expect(screen.getByText('Active tasks: 2')).toBeInTheDocument()

        // Cocher la tâche 1
        // Nous devons trouver la case à cocher spécifique. Puisque nous venons de les ajouter, elles sont dans l'ordre.
        const checkboxes = screen.getAllByRole('checkbox')
        await user.click(checkboxes[0])
        expect(screen.getByText('Active tasks: 1')).toBeInTheDocument()

        // Supprimer la tâche 2 (qui est la seule active)
        const deleteButtons = screen.getAllByRole('button', { name: 'Delete' })

        await user.click(deleteButtons[1])

        // Maintenant, seules la tâche 1 reste, et elle est cochée. Donc le compteur actif devrait être 0.
        expect(screen.getByText('Active tasks: 0')).toBeInTheDocument()
    })
})
