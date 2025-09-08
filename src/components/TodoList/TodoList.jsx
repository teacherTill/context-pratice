import { TasksContext } from '../../context/TodoContext'
import { useContext } from 'react'
import TodoItem from '../TodoItem/TodoItem'

const TodoList = () => {
  const { todos } = useContext(TasksContext)
  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem text={todo.text} id={todo.id} completed={todo.completed} />
      ))}
    </ul>
  )
}

export default TodoList
