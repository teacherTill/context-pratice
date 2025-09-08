import { createContext, useState } from 'react'

export const TasksContext = createContext(null)

const TodoContext = ({ children }) => {
  const [todos, setTodos] = useState([])

  const addTodo = (text) => {
    const newTodo = { id: Date.now(), text, completed: false }
    setTodos([...todos, newTodo])
  }
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => id !== todo.id))
  }
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const data = {
    todos,
    addTodo,
    deleteTodo,
    toggleTodo,
  }

  return <TasksContext.Provider value={data}>{children}</TasksContext.Provider>
}

export default TodoContext
