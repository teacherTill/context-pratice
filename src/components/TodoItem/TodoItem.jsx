import { TasksContext } from '../../context/TodoContext'
import { useContext } from 'react'

const TodoItem = ({ text, completed, id }) => {
  const { deleteTodo, toggleTodo } = useContext(TasksContext)

  return (
    <li>
      <input
        type="checkbox"
        checked={completed}
        onChange={() => toggleTodo(id)}
      />
      <span>{text}</span>
      <button onClick={() => deleteTodo(id)}>удалить</button>
    </li>
  )
}

export default TodoItem
