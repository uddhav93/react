import React from 'react'
import { Provider } from 'react-redux'
import store from './store'
import TodoForm from './TodoForm'
import TodoDisplay from './TodoDisplay'


function Provider1() {
  return (
    <>
        <Provider store={store}>
            <TodoForm/>
            <TodoDisplay/>
        </Provider>
    </>
  )
}

export default Provider1
