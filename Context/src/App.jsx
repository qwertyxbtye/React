import { useState } from 'react'
import './App.css'
import { UserProvider } from './Context/userContext'
import Header from './Components/Header'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <UserProvider>
        <Header/>
      </UserProvider> 
    </>
  )
}

export default App
