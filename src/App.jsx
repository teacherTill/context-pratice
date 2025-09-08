import './App.css'
import TodoContext from './context/TodoContext'
import AddToForm from './components/AddToForm/AddToForm'
import TodoList from './components/TodoList/TodoList'

function App() {
  return (
    <TodoContext>
      <div>
        <h1>MyTodoList</h1>
        <AddToForm />
        <TodoList />
      </div>
    </TodoContext>
  )
}

export default App
