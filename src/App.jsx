import { useState } from 'react';
import axios from 'axios';

function App() {
  const [fact, setFact] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    // Fetch logic goes here 
    setFact('');
    setError(null);

    try {
      const response = await axios.get('https://catfact.ninja/fact');
      setFact(response.data.fact);
    } catch (err) {
      setError('Failed to fetch cat fact. Please try again later.');
      console.error(err);
    }
  };

  return (
    <div>
      <h1>Cat Fact Finderg</h1>
      <form onSubmit={handleSubmit}>
        <button type="submit">Get Cat Fact</button>
      </form>
      {fact && <p>{fact}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}

export default App; 
