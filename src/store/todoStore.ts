import { create } from 'zustand';
import { nanoid } from 'nanoid';
import type { Todo } from '../types/todo';

interface TodoState {
  todos: Todo[];
  // C - Create
  addTodo: (title: string) => void;
  // R - Read (just expose `todos` itself, but we add a filtered getter too)
  getTodoById: (id: string) => Todo | undefined;
  // U - Update
  updateTodoTitle: (id: string, title: string) => void;
  toggleTodo: (id: string) => void;
  // D - Delete
  deleteTodo: (id: string) => void;
  clearCompleted: () => void;
}

export const useTodoStore = create<TodoState>((set, get) => ({
  todos: [],

  addTodo: (title) => {
    const trimmed = title.trim();
    if (!trimmed) return; // no ghost todos, thank you
    const newTodo: Todo = {
      id: nanoid(),
      title: trimmed,
      completed: false,
      createdAt: Date.now(),
    };
    set((state) => ({ todos: [newTodo, ...state.todos] }));
  },

  getTodoById: (id) => get().todos.find((t) => t.id === id),

  updateTodoTitle: (id, title) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    set((state) => ({
      todos: state.todos.map((t) =>
        t.id === id ? { ...t, title: trimmed } : t
      ),
    }));
  },

  toggleTodo: (id) =>
    set((state) => ({
      todos: state.todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      ),
    })),

  deleteTodo: (id) =>
    set((state) => ({
      todos: state.todos.filter((t) => t.id !== id),
    })),

  clearCompleted: () =>
    set((state) => ({
      todos: state.todos.filter((t) => !t.completed),
    })),
}));
