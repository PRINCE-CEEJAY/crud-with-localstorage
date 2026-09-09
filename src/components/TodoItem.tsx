import { useState } from 'react'
import type { Todo } from '../types/todo'
import { useTodoStore } from '../store/todoStore'

interface TodoItemProps {
  todo: Todo
}

export function TodoItem({ todo }: TodoItemProps) {
  const toggleTodo = useTodoStore((state) => state.toggleTodo)
  const deleteTodo = useTodoStore((state) => state.deleteTodo)
  const updateTodoTitle = useTodoStore((state) => state.updateTodoTitle)

  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(todo.title)

  const commitEdit = () => {
    updateTodoTitle(todo.id, draft)
    setIsEditing(false)
  }

  return (
    <li className={`todo-item ${todo.completed ? 'is-done' : ''}`}>
      <label className="todo-check">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
        />
        <span className="checkmark" aria-hidden>
          {todo.completed ? '✅' : '⬜'}
        </span>
      </label>

      {isEditing ? (
        <input
          className="todo-edit-input"
          value={draft}
          autoFocus
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commitEdit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') commitEdit()
            if (e.key === 'Escape') {
              setDraft(todo.title)
              setIsEditing(false)
            }
          }}
        />
      ) : (
        <span
          className="todo-title"
          onDoubleClick={() => setIsEditing(true)}
          title="Double-click to edit"
        >
          {todo.title}
        </span>
      )}

      <div className="todo-actions">
        <button
          className="btn btn-icon"
          onClick={() => setIsEditing((v) => !v)}
          aria-label="Edit todo"
        >
          ✏️
        </button>
        <button
          className="btn btn-icon"
          onClick={() => deleteTodo(todo.id)}
          aria-label="Delete todo"
        >
          🗑️
        </button>
      </div>
    </li>
  )
}
