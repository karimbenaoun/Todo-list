import type { Todo } from "../tyoes";

interface TodoSummaryProps {
    todos: Todo[],
    onDeleteAllCompleted: ()=> void;
}


export default function TodoSummary({
    todos, 
    onDeleteAllCompleted
}:TodoSummaryProps){
    const completedTodos = todos.filter(todo => todo.completed)
    return (
        <div className="text-center space-y-2">
            <p className="text-sm font-medium">
                {completedTodos.length}/{todos.length} Todos Completed!
            </p>
            {completedTodos.length > 0 && (
                <button
                onClick={onDeleteAllCompleted}
                className="text-red-500 hover:underline text-sm font-medium">
                    Delete All Completed
                </button>
            ) }
        </div>
    )
}