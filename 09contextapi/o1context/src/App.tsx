import { createContext, useState } from 'react'

import CompA from './components/CompA.jsx';
 const Fname=createContext();
function App() {
  const [count, setCount] = useState(200)

 

  return (
    <>
     <Fname.Provider value={{
      name: "Akanksha Sonkar",
      count: count,
      setCount: setCount
    }}> <CompA/></Fname.Provider>
    </>
  )
}

export default App;
export {Fname};
