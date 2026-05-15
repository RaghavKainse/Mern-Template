import { useState, useEffect } from 'react'
import axios from 'axios'

function App() {
  const [message, setMessage] = useState('')

  useEffect(() => {
    const fetchMessage = async () => {
      try {
        const response = await axios.get(import.meta.env.VITE_API_URL || 'http://localhost:5000')
        setMessage(response.data.message)
      } catch (err) {
        console.error('Error fetching data:', err)
        setMessage('Failed to load message')
      }
    }
    fetchMessage()
  }, [])

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-gray-800 p-4">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">Welcome to MERN Stack Template</h1>
      <p className="text-xl">Backend says: <span className="font-semibold text-green-600">{message ? message : 'Loading...'}</span></p>
    </div>
  )
}

export default App;
