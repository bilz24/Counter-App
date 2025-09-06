import { useState } from 'react'
import './App.css'

function App() {
  let [count, setCount] = useState(0)

  let increment = () => setCount(count + 1)
  let decrement = () => setCount(count - 1)

  return (
    <div className="app-wrapper">
      {/* Left Section */}
      <div className="left-section">
        <h1>Counter App</h1>
        <p>Made by Bilal Ahmed</p>
      </div>

      {/* Right Section */}
      <div className="right-section">
        <h2>{count}</h2>
        <div className="buttons">
          <button className="increment" onClick={increment}>+</button>
          <button className="decrement" disabled={count === 0} onClick={decrement}>-</button>
        </div>
      </div>
    </div>
  )
}

export default App
