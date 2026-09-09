import { useState, type FormEvent } from 'react'
import { useTodoStore } from '../store/todoStore'

export function TodoForm() {
  const [title, setTitle] = useState('')
  const addTodo = useTodoStore((state) => state.addTodo)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    addTodo(title)
    setTitle('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        className="todo-input"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What needs doing, chief?"
        aria-label="New todo title"
      />
      <button className="btn btn-add" type="submit">
        Add 🍯
      </button>
    </form>
  )
}
