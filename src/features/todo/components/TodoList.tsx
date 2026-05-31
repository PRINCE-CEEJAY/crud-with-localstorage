import { useState } from "react"
import { type TODO } from "../../../types/todo"
import { useTasks } from "../../../hooks/useTasks"
import { motion, AnimatePresence, transform } from "framer-motion"

const TodoList = () => {
    const [todoInput, setTodoInput] = useState('')
    const {tasks: todos, addTask, deleteTask, updateTask, toggleCompleted } = useTasks()
    const [updateItem, setUpdateItem] = useState<TODO | null>({
        id: '',
        text: '',
        completed: false
    })

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();
        if(!todoInput.trim()) return

        if(updateItem !== null){
            updateTask(updateItem.id, todoInput)
            setUpdateItem(null)
        }else {
            addTask(todoInput) 
        } 
        
        setTodoInput('')   
    }

    const handleUpdate = (task: TODO) => {
        setUpdateItem(task)
        setTodoInput(task.text)
    }

    // motion
    const container = {
        hidden: { },
        show: {
            transition: {
                delayChildren: 0.5,
                staggerChildren: 0.2,
            }
        }
    }

    const items = {
        hidden: {
            opacity: 0,
            y: 20
        },

        show: {
            opacity: 1,
            y: 0
        },
        exit: {
            opacity: 0,
            y:20
        }
    }
    

  return (
    <AnimatePresence mode="wait">
        <div className="w-xl mx-auto p-4  backdrop-blur-md rounded-md border-2">
            <h1 className="text-transparent text-5xl font-bold bg-clip-text bg-linear-to-r from-blue-800 via-red-400 to-green-800 text-center">TODO LIST</h1>        <form onSubmit={handleSubmit} className="w-full items-center flex justify-center rounded-full gap-3">
                <input
                className="flex-grow p-2 rounded border-2 focus:ring-2 font-bold" 
                placeholder="Enter New Todo ..."
                value={todoInput}
                onChange={(e)=> setTodoInput(e.target.value)}
                />
                <button className="px-6 py-1 rounded-lg cursor-pointer font-bold bg-green-500 hover:opacity-90 hover:border-1 transition-all">{updateItem !== null ? 'Save': 'Add'}</button>
            </form>


            <motion.div className="grid grid-cols-2 gap-3 w-full mt-2 "
        variants= {container} 
        initial='hidden'
        animate='show'
        exit='hidden'
            >
                {
                    todos?.map(item=> (
                        <motion.div key={item.id} className={` m-1 rounded-md p-2 bg-black/30 text-white backdrop-blur-lg flex flex-col justify-between"`}
                        variants={items}
                        >
                            <div className={`${item.completed ? 'line-through bg-red-500': ''} rounded p-2`}>
                                <h2> ID: {item.id.toString().substring(0, 8)}...</h2>
                                <h2>Todo : {item.text}</h2>
                            </div>

                            <div className="flex justify-evenly mt-2">
                                <button
                                onClick={()=> handleUpdate(item)}
                                className="px-4 rounded-md py-1 cursor-pointer text-white font-bold bg-blue-500 hover:opacity-85 transition-all"
                                >Edit</button>

                                <button
                                onClick={()=> toggleCompleted(item.id)}
                                className={`bg-blue-600 px-4 rounded-md py-1 cursor-pointer text-white font-bold hover:opacity-85 transition-all`}
                                >{item.completed ? 'Undo': 'Done'}</button>

                                <motion.button
                                  whileHover={{
                                    scale: 0.95,
                                    rotate: [0, -2, 2, -2, 0],
                                            }}
                                            transition={{
                                                duration: 0.2,
                                            }}
                                onClick={()=> deleteTask(item.id)}
                                className="px-4 py-1 rounded-md cursor-pointer text-white font-bold bg-red-500 hover:opacity-85 transition-all"
                                >Delete</motion.button>
                            </div>
                        </motion.div>
                    ))
                }
            </motion.div>
        </div>
    </AnimatePresence>
  )
}

export default TodoList