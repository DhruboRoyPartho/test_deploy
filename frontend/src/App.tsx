import {useEffect, useState} from 'react';

function App() {
  const [message, setMessage] = useState('Loading...');
  
  useEffect(() => {
    const loadHealth = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/health`);
        const data = await response.json();
        setMessage(data.message);
      } catch (error) {
        setMessage('Error fetching.');
      }
    }
    loadHealth();
  }, []);

  return (
    <div>
      <h1>{message}</h1>
    </div>
  );
}

export default App;