import { useState } from 'react';

export default function TodoList() {
    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState('');

    const handleAddTodo = (e) => {
        e.preventDefault();
        if (inputValue.trim() === '') return;

        const newTodo = {
            id: Date.now(),
            text: inputValue,
            completed: false
        };

        setTodos([...todos, newTodo]);
        setInputValue('');
    };

    const toggleTodo = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    const activeCount = todos.filter(todo => !todo.completed).length;

    const styles = {
        container: {
            padding: '20px',
            maxWidth: '400px',
            margin: '0 auto'
        },
        form: {
            marginBottom: '20px'
        },
        input: {
            padding: '8px',
            marginRight: '10px',
            width: '70%'
        },
        addButton: {
            padding: '8px 16px'
        },
        activeCount: {
            marginBottom: '20px'
        },
        list: {
            listStyle: 'none',
            padding: 0
        },
        listItem: {
            display: 'flex',
            alignItems: 'center',
            marginBottom: '10px',
            padding: '10px',
            border: '1px solid #ddd',
            borderRadius: '4px'
        },
        checkbox: {
            marginRight: '10px'
        },
        text: {
            flexGrow: 1,
            textAlign: 'left'
        },
        deleteButton: {
            marginLeft: '10px',
            background: '#ff4444',
            color: 'white',
            border: 'none',
            padding: '5px 10px',
            borderRadius: '4px',
            cursor: 'pointer'
        }
    };

    return (
        <div style={styles.container}>
            <h2>Todo List</h2>
            <form onSubmit={handleAddTodo} style={styles.form}>
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Add a new task"
                    style={styles.input}
                />
                <button type="submit" style={styles.addButton}>Add</button>
            </form>

            <div style={styles.activeCount}>
                <strong>Active tasks: {activeCount}</strong>
            </div>

            <ul style={styles.list}>
                {todos.map(todo => (
                    <li key={todo.id} style={styles.listItem}>
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => toggleTodo(todo.id)}
                            style={styles.checkbox}
                        />
                        <span style={{
                            ...styles.text,
                            textDecoration: todo.completed ? 'line-through' : 'none'
                        }}>
                            {todo.text}
                        </span>
                        <button
                            onClick={() => deleteTodo(todo.id)}
                            style={styles.deleteButton}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
