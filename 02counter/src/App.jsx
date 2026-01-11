import {useState,useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  
 let [counter,SetCounter]=useState(10)
   

  const addValue=()=>{
    if(counter<20){
    counter=counter+1
  }
    SetCounter(counter)
    console.log("Button Clicked",counter);
  }
  const decreaseValue=()=>{
  if (counter > 0) {
    counter=counter-1
  }
    SetCounter(counter)
    console.log("Button Clicked",counter);
  }

  return (
    <>
      <div>
       <h1>Chai Aur React</h1>
       <h2>Counter:{counter}</h2>
       <button onClick={addValue}>Increment {counter}</button><br />
       <button onClick={decreaseValue}>Decrement{counter}</button>
      </div>


    </>
  )
}

export default App
