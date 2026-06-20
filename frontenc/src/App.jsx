import React from 'react'
import MainRouter from './router/MainRouter'
import { ShopContextProvider } from './context/ShopContext'

const App = () => {
  return (
    <ShopContextProvider>
      <MainRouter />
    </ShopContextProvider>
  )
}

export default App