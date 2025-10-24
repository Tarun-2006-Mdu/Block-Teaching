import React from 'react'
import './App.css'
import { store } from './Store'
import { Provider } from 'react-redux'
import Button from './Button'
function App() {
  return (
    <Provider store={store}>
    <div>
      <h1>Hello Redux</h1>
      <Button/>
    </div>
    </Provider>
  )
}

export default App
