import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'



function App() {
  /*
  const [count, setCount] = useState(0)
  const backgroundcolorchange=(event)=>{
    console.log("Button Clicked",event.target.value);
    let colorvalue=event.target.value
    document.body.style.backgroundColor=colorvalue
  }

   const colors = [
    "gray", "red", "orange", "amber", "yellow", "lime", "green",
    "emerald", "teal", "cyan", "sky", "blue", "indigo", "violet",
    "purple", "fuchsia", "pink", "rose"
  ];

  return (
    <>
     <h1 className="text-2xl font-bold mb-4">Tailwind Buttons</h1>
      <div  id="buttonContainer" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"> 
      
        {colors.map((color) => (
        <button className={`px-4 py-2 rounded bg-${color}-500`} onClick={ backgroundcolorchange} value={color}>{color}</button>

     
        ))}
     
   


      </div>*/
      let [color, setColor] = useState("olive") 
      const colors = [
          "gray", "red", "orange", "amber", "yellow", "lime", "green",
          "emerald", "teal", "cyan", "sky", "blue", "indigo", "violet",
          "purple", "fuchsia", "pink", "rose"
        ];

  return (
    <body style={{ backgroundColor: color }}>
      <div
      className="w-full h-screen min-h-screen duration-200 flex gap-2 p-4"
      style={{ backgroundColor: color }}
    >
       {colors.map((color2) => (
      <button style={{backgroundColor:color2}} className={`px-4 py-2 rounded bg-${color2}-500`} onClick={ ()=>{setColor(color2)}} value={color2}>{color2}</button>
      ))}
      </div>
      </body>
  )
}

export default App
