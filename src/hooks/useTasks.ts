import { useLocalStorage } from './useLocalStorage';
import { type TODO } from '../types/todo';
export function useTasks() {
  const [tasks, setTasks] = useLocalStorage('task-key', []);

  const addTask = (task: string) => {
    const newTodo: TODO = {
      id: crypto.randomUUID(),
      text: task,
      completed: false,
      createdAt: new Date(),
    };
    setTasks([...tasks, newTodo]);
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((item) => item.id !== id));
  };

  const updateTask = (id: string, newTask: string) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, text: newTask } : task)),
    );
  };

  const toggleCompleted = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  return { tasks, addTask, deleteTask, updateTask, toggleCompleted };
}
