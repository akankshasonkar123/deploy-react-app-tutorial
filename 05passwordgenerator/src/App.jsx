import { useState, useCallback } from 'react'
import './App.css'

function App() {
  const [password, setPassword] = useState("s23232323###")
  const [length, setLength] = useState(10)
  const [charAllowed, setCharAllowed] = useState(false)
  const [numberAllowed, setNumberAllowed] = useState(false)

  const generatePassword = useCallback(() => {
    let charSet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'

    if (charAllowed) {
      charSet += '!@#$%^&*()_+~`|}{[]:;?><,./-='
    }

    if (numberAllowed) {
      charSet += '0123456789'
    }

    let newPassword = ''
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charSet.length)
      newPassword += charSet[randomIndex]
    }

    setPassword(newPassword)
  }, [length, charAllowed, numberAllowed])

  return (
    <div className="flex shadow rounded-lg p-8 flex-col max-w-md mx-auto mt-20">
      <h1 className="bg-green-400 text-black p-4 rounded-xl text-center">
        Password Generator
      </h1>

      <input
        type="text"
        value={password}
        readOnly
        className="mt-4 p-2 border rounded"
      />

      <div className="mt-4">
        <label>Password Length: {length}</label>
        <input
          type="range"
          min="5"
          max="20"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full"
        />
      </div>

      <label className="mt-2">
        <input
          type="checkbox"
          checked={charAllowed}
          onChange={(e) => setCharAllowed(e.target.checked)}
        />{' '}
        Include Special Characters
      </label>

      <label className="mt-2">
        <input
          type="checkbox"
          checked={numberAllowed}
          onChange={(e) => setNumberAllowed(e.target.checked)}
        />{' '}
        Include Numbers
      </label>

      <button
        className="bg-blue-500 text-white p-2 rounded mt-4"
        onClick={generatePassword}
      >
        Generate Password
      </button>
    </div>
  )
}

export default App
