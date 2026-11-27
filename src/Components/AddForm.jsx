import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todos/todoSlice'

//dispatch is a function provided by the react-redux library that allows components to send actions to the Redux store. It is used to trigger state changes in the store by dispatching actions defined in the reducers. In this case, the dispatch function is used to send the addTodo action, which adds a new todo item to the Redux store's state when the form is submitted.
//In simple words, dispatch is a way for components to communicate with the Redux store and request updates to the state based on user interactions or other events.
//Here in this code, useDipatch hook is called and stored in a variable called dispatch. This variable is then used to dispatch the addTodo action when the form is submitted, allowing the component to update the Redux store with the new todo item.


export default function AddForm() {
    let [task, setTask] = useState('');
    const dispatch = useDispatch();
    
    const submitHandler = (e) => {
        e.preventDefault();
        console.log(task);
        dispatch(addTodo(task));
        setTask('');
    }

    const changeHandler = (e) => {
        setTask(e.target.value);
    }

    return(
        <>
        <form onSubmit = {submitHandler}>
            <input type="text" placeholder='Enter Task' value={task} onChange={changeHandler} />
            <br></br>
            <button type='submit'>Add</button>
        </form> 
        </>
    )
}