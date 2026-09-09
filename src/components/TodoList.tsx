import { useMemo, useState } from 'react'
import { useTodoStore } from '../store/todoStore'
import { TodoItem } from './TodoItem'

type Filter = 'all' | 'active' | 'completed'

export function TodoList() {
  const todos = useTodoStore((state) => state.todos)
  const clearCompleted = useTodoStore((state) => state.clearCompleted)
  const [filter, setFilter] = useState<Filter>('all')

  const visibleTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter((t) => !t.completed)
      case 'completed':
        return todos.filter((t) => t.completed)
      default:
        return todos
    }
  }, [todos, filter])

  const remaining = todos.filter((t) => !t.completed).length

  if (todos.length === 0) {
    return (
      <p className="empty-state">
        No todos yet. The bear's den is suspiciously tidy 🐻🧹
      </p>
    )
  }

  return (
    <>
      <ul className="todo-list">
        {visibleTodos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>

      <div className="todo-footer">
        <span>{remaining} left to conquer</span>

        <div className="filters">
          {(['all', 'active', 'completed'] as Filter[]).map((f) => (
            <button
              key={f}
              className={`btn btn-filter ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <button className="btn btn-clear" onClick={clearCompleted}>
          Clear completed
        </button>
      </div>
    </>
  )
}
