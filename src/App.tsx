import { TodoForm } from './components/TodoForm'
import { TodoList } from './components/TodoList'

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>🐻 Zustand Todo Den</h1>
        <p className="subtitle">
          A tiny CRUD app where the state bear guards your tasks.
        </p>
      </header>

      <main className="card">
        <TodoForm />
        <TodoList />
      </main>
    </div>
  )
}

export default App
