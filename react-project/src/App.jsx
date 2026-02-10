import { useState, useReducer, useEffect } from 'react'
import './App.css'

function Header( {name, year} ) {
  return (
  <header>
    <h1>{name}'s Kitchen</h1>
    <p>Copyright {year} </p>
  </header>
  )
}

const items = [
  "Macaroni and Cheese",
  "Salmon with Potatoes",
  "Tofu with Vegetables",
  "Minestrone Soup"
]

const dishObjects = items.map((dish, i) => ({
  id: i,
  title: dish,
}))

function Main( { dishes, openStatus, onStatus } ) {
  return (
    <>
      <div>
        <button onClick={() => onStatus(true)}>
          I want to be open
          </button>
        <h2>Welcome to this delicious restaurant! {" "}
          {openStatus ? "Open" : "Closed"}
        </h2>
      </div>
      <main>
        <img 
          src="https://github.com/eveporcello.png"
          height={200}
          alt="the photo from the tutorial"
        />
        <ul>
          {dishes.map((dish) => (
          <li key={dish.id} style={{ listStyleType: "none" }}>
            {dish.title}
            </li>
          ))}
        </ul>
      </main>
    </>
  )
}

function App() {
  //const [status, setStatus] = useState(true)
  const [status, toggle] = useReducer(
    (status) => !status,
    true
  )

  useEffect=(() => {
    console.log(`The restaurant is ${status ? "open" : "closed"}.`)
  }, [status])

  return (
    <div>
      <h1>The restaurant is curretly {" "}.
        {status ? "open" : "closed"}
      </h1>
      <button onClick={toggle}>
        {status ? "Closed" : "Open"}
        </button>
      <Header name="Craig" year={2025} />
      <Main dishes={dishObjects} openStatus={status} onStatus={toggle} />
    </div>
  )
}

export default App
