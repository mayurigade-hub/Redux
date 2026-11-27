import { useSelector } from 'react-redux'
import AddForm from './AddForm'
import { useDispatch } from 'react-redux'
import { deleteTodo } from '../features/todos/todoSlice'

export default function Todos() {
    const dispatch = useDispatch();

    const onDeleteHandler = (todoId) => {
    dispatch(deleteTodo(todoId));
    }

    const todos = useSelector((state) => state.reducer.todos);
    return(
        <>
        <h1>Todos</h1>
        <AddForm />
        <ul>
            {todos.map((todo) => (
                <li key={todo.id}>{todo.task}
                <button onClick = {() => onDeleteHandler(todo.id) }>Delete</button>
                </li>  
            ))}   
        </ul>
        </>
    )

    //useSelector is a hook provided by the react-redux library that allows functional components to access the Redux store's state. It takes a selector function as an argument, which specifies the part of the state that the component needs to access. In this case, it retrieves the todos array from the Redux store's state and assigns it to the todos variable. This enables the Todos component to render the list of todos dynamically based on the current state of the Redux store.
}