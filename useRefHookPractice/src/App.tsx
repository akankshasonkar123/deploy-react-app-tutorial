import { useRef } from 'react'
import './App.css'

function App() {
  const inputRef=useRef(null)
  const inputHandler=()=>{
    inputRef.current.focus()
    inputRef.current.value="Hello World"
    inputRef.current.style.color="red"

  }
  const toggleHandler=()=>{
    if(inputRef.current.style.display==="none"){
      inputRef.current.style.display="block"
    }else{
      inputRef.current.style.display="none" 
    }
  }


  return (
    <>
    <button onClick={toggleHandler}> Toggle</button>
    <input ref={inputRef} value=""  type="text"  placeholder='please enter value'/>
    <button onClick={inputHandler}>Focus Input</button>
    
    </>
  )
}

export default App
