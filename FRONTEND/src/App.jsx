import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import axios from 'axios'
import { useEffect } from 'react'

function App() {
  const [jokes , setjokes] = useState([])

  useEffect(() => {
    axios.get('/api/jokes')
    .then((response) => {
      setjokes(response.data)
    })
    .catch((error) => {
      console.error('Error fetching jokes:', error);
    });
  }, [])

  return (
    <>
    
    <h1> chai and full stack</h1>
    <p>Jokes : {jokes.length}</p>

    {
      jokes.map((joke , index) => (
        <div key={joke.id}>
          <h2>{joke.title}</h2>
          <p>{joke.content}</p>
        </div>
      ))
    }
    
    </>
  )
}

export default App
