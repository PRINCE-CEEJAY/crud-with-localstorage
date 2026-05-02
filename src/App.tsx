import TodoList from "./features/todo/components/TodoList"

const App = () => {
  return (
    <div className='flex flex-col justify-center items-center min-h-screen bg-gray-500'>
      <TodoList/>
    </div>
  )
}

export default App