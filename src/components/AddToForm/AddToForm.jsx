import { TasksContext } from '../../context/TodoContext'
import { useContext, useState } from 'react'

const AddToForm = () => {
  const [text, setText] = useState('')
  const { addTodo, todos } = useContext(TasksContext)

  console.log(todos)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (text.trim()) {
      addTodo(text)
      setText('')
    }
  }
  return (
    <form onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        type="text"
        placeholder="Add a new task"
      />
      <button type="submit">Add todo</button>
    </form>
  )
}

export default AddToForm
