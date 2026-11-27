import { useSelector } from 'react-redux'
import AddForm from './AddForm'

export default function Todos() {
    const todos = useSelector((state) => state.reducer.todos);
    return(
        <>
        <h1>Todos</h1>
        <AddForm />
        <ul>
            {todos.map((todo) => (
                <li key={todo.id}>{todo.task}</li>
            ))}
        </ul>
        </>
    )

    //useSelector is a hook provided by the react-redux library that allows functional components to access the Redux store's state. It takes a selector function as an argument, which specifies the part of the state that the component needs to access. In this case, it retrieves the todos array from the Redux store's state and assigns it to the todos variable. This enables the Todos component to render the list of todos dynamically based on the current state of the Redux store.
}