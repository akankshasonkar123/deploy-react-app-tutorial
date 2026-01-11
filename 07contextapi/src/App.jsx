import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserContextProvider from './context/userContextProvider'
import Login from './context/Login'
import Profile from './context/Profile'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <UserContextProvider>
        <h1>React with Chai share is important!!!</h1>
        <Login/>
        <Profile/> 
     </UserContextProvider>
    </>
  )
}

export default App
