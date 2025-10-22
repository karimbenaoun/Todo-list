import type { Todo } from "../tyoes"
import {Trash2} from 'lucide-react'

interface TodoItemProps {
    todo: Todo
    onCompletedChange: (id: number, completed: boolean) => void
    onDelete: (id: number) => void
}


export default function TodoItem ({todo, onCompletedChange, onDelete}: TodoItemProps){

    return (
        <div>
            <label className="flex items-center gap-2 border rounded-md p-2 border-gray-400 bg-white hover:bg-slate-50">
                <input 
                type="checkbox"
                checked={todo.completed}
                onChange={(e) => onCompletedChange(todo.id, e.target.checked)}
                className="scale-125"
                />
                <span className={todo.completed ? "line-through text-gray-400": ""}>
                    {todo.title}
                </span>
                <button className="p-2 rounded hover:bg-red-100 text-red-600 hover:text-red-700 transition-colors ml-auto"
                aria-label="Delete"
                onClick={() => onDelete(todo.id)}
                ><Trash2 size={20} color="red"/></button>
            </label>
        </div>
    )
}