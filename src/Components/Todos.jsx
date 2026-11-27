import { useSelector } from 'react-redux'

export default function Todos() {
    const todos = useSelector((state) => state.reducer.todos);
    return(
        <>
        <h1>Todos</h1>
        <ul>
            {todos.map((todo) => (
                <li key={todo.id}>{todo.task}</li>
            ))}
        </ul>
        </>
    )
}