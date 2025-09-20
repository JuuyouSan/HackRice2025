import { useState, useEffect} from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('')

  useEffect(() => {
    // Fetch data from the backend API
    fetch('http://localhost:5001/api/test')
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => console.error("Failed to fetch:", err));
  }, []);

  return (
    <>
      <h1> THE FRIDGE</h1>
      <p>Backend says: {message}</p>
    </>
  )
}

export default App
