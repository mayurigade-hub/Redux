import './App.css'
import Todos from './Components/Todos'
import { Provider } from 'react-redux'
import { store } from './app/store'

function App() {

  return (
    <>
      <h1>Redux Project</h1>
      <Provider store={store}>
        <Todos />
      </Provider>
    </>
  )
}

//provider is used to provide the store to the entire application. It wraps the Todos component, allowing it to access the Redux store and its state.
//In simple words, the Provider component makes the Redux store available to all components in the application, enabling them to read from and write to the store as needed.
//Now Todos component can access the Redux store

export default App
