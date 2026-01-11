import { useState } from 'react'

import './App.css'
import './index.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className='flex pt-4 text-center bg-orange-500'>Currency App with Chai</h1>
    </>
  )
}

export default App
