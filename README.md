# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# Redux Todo Application

A simple React todo application built with **Vite**, **Redux Toolkit**, and **React Redux**. The project demonstrates the basic Redux data flow:

**User action -> React component -> dispatch(action) -> Redux reducer -> updated store -> React re-render**

## Features

- Display an initial demo todo
- Add a new todo
- Delete a todo
- Manage application state with Redux Toolkit
- Connect React components to Redux using hooks

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | Builds the user interface |
| Vite 8 | Development server and production build tool |
| Redux Toolkit | Creates the store, slice, actions, and immutable reducers |
| React Redux | Provides Redux state and dispatch access to React components |
| ESLint | Checks JavaScript and JSX for common problems |

## Project Structure

```text
redux-project/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── app/
│   │   └── store.js              # Redux store configuration
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── Components/
│   │   ├── AddForm.jsx           # Todo input form
│   │   └── Todos.jsx             # Todo list and delete behavior
│   ├── features/
│   │   └── todos/
│   │       └── todoSlice.js      # Todo state, actions, and reducer
│   ├── App.css
│   ├── App.jsx                   # Application root component
│   ├── index.css
│   └── main.jsx                  # React entry point
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

## Application Flow

1. `main.jsx` mounts the React application and renders `App.jsx` inside `StrictMode`.
2. `App.jsx` creates the Redux store and makes it available through the `Provider` component.
3. `Todos.jsx` reads the todo list from Redux with `useSelector`.
4. `AddForm.jsx` reads and controls the text input with `useState`.
5. Submitting the form dispatches the `addTodo` action.
6. `todoSlice.js` receives the action and adds the todo to state.
7. React Redux re-renders components that use the changed state.
8. Clicking Delete dispatches `deleteTodo` with the selected todo ID.

## Getting Started

### Prerequisites

Install a recent version of Node.js and npm.

Check the installed versions:

```bash
node --version
npm --version
```

### Installation

Open a terminal inside the project folder and run:

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

Vite will print a local URL, usually:

```text
http://localhost:5173
```

Open that address in a browser. The development server supports hot module replacement.

### Create a Production Build

```bash
npm run build
```

The optimized production files are generated in the `dist` directory.

### Preview the Production Build

```bash
npm run preview
```

### Run ESLint

```bash
npm run lint
```

## Available npm Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint |

## Redux Store

The store is configured in `src/app/store.js`:

```js
import { configureStore } from '@reduxjs/toolkit'
import todoReducer from '../features/todos/todoSlice'

export const store = configureStore({
    reducer: {
        reducer: todoReducer,
    },
})
```

The Redux state has the following shape:

```js
{
  reducer: {
    todos: [
      {
        id: 1,
        task: 'demo-task',
        isDone: false
      }
    ]
  }
}
```

Because the todo reducer is registered with the key `reducer`, components access the todo array with:

```js
state.reducer.todos
```

## Todo Slice

`src/features/todos/todoSlice.js` creates the todo state and reducers.

### Initial State

```js
const initialState = {
  todos: [{ id: 1, task: 'demo-task', isDone: false }],
}
```

### `addTodo`

Adds a todo using a generated ID:

```js
addTodo: (state, action) => {
  const newTodo = {
    id: nanoid(),
    task: action.payload,
    isDone: false,
  }
  state.todos.push(newTodo)
}
```

The form dispatches the action with the task entered by the user:

```js
dispatch(addTodo(task))
```

Redux Toolkit and Immer allow this reducer to update state safely using direct-looking mutations such as `push`.

### `deleteTodo`

Removes a todo by matching its ID:

```js
deleteTodo: (state, action) => {
  state.todos = state.todos.filter(
    (todo) => todo.id !== action.payload
  )
}
```

### `markAsDone`

The slice also exports a `markAsDone` action. It is not currently connected to a button in the interface.

## React Components

### `App`

`src/App.jsx` renders the application heading and wraps `Todos` in `Provider`:

```jsx
<Provider store={store}>
  <Todos />
</Provider>
```

`Provider` gives every nested component access to the Redux store.

### `Todos`

`src/Components/Todos.jsx`:

- Uses `useSelector` to read todos
- Uses `useDispatch` to dispatch actions
- Renders the todo list
- Displays a Delete button for each todo

Example selector:

```js
const todos = useSelector((state) => state.reducer.todos)
```

Example delete dispatch:

```js
dispatch(deleteTodo(todoId))
```

### `AddForm`

`src/Components/AddForm.jsx`:

- Stores the input value in React state with `useState`
- Prevents the form's browser refresh behavior with `preventDefault()`
- Dispatches `addTodo`
- Clears the input after submission

## Entry Point and Styling

`src/main.jsx` imports `index.css` and uses `createRoot` to mount `App` into the `<div id="root"></div>` element in `index.html`.

`StrictMode` is enabled for development. It may run certain React development lifecycle checks twice to help reveal side effects.

- `index.css` contains global variables and base page styles.
- `App.css` contains styles for template-specific demo elements.

## How the Data Flow Works

Adding a todo follows these steps:

```text
User types: "Study Redux"
        |
        v
AddForm setTask("Study Redux")
        |
        v
submitHandler runs
        |
        v
dispatch(addTodo("Study Redux"))
        |
        v
todoSlice addTodo reducer creates:
{ id: nanoid(), task: "Study Redux", isDone: false }
        |
        v
Redux store state updates
        |
        v
useSelector receives the new todos array
        |
        v
Todos re-renders and displays the new item
```

## Potential Improvements

- Add a Mark Done/Unmark button
- Add empty-input validation
- Persist todos in `localStorage`
- Add an edit-todo action
- Add confirmation before deletion
- Improve the layout and add custom styles
- Add unit and integration tests
- Add unique todo filtering or sorting

## Key Concepts

### Redux Store

The store holds the application state and provides the `dispatch` and `getState` functions.

### Action

An action is an object that describes a state change. Redux Toolkit action creators such as `addTodo(task)` generate actions automatically.

### Reducer

A reducer receives the current state and an action, then determines how the state should change.

### Slice

A Redux Toolkit slice combines related state, actions, and reducers into one module.

### Dispatch

`dispatch` sends an action to the Redux store.

### `useSelector`

`useSelector` reads state from Redux and subscribes the component to state changes.

### `useDispatch`

`useDispatch` gives a React component access to the Redux `dispatch` function.

### `Provider`

`Provider` makes the Redux store available to descendant components.

