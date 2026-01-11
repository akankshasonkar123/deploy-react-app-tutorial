import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './component/card.jsx'

function App() {
  const [count, setCount] = useState(0)
 

  return (
    <>
    <h1 className= 'bg-green-400 text-black p-4 rounded-xl '>Tailwind CSS</h1>
    <Card  name={"ChaiAurCode"}  price={"$200"} availability={"OutOfStock"}/>
    <Card />

    </>
  )
}

export default App
