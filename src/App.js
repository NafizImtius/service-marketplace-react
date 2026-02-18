import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState,useEffect } from 'react';
import HomePage from './HomePage';
import AddProvider from './AddProvider';

function App() {
  
  const [providers, setProviders] = useState([]);
 useEffect(() => {
  // Fetch providers from Flask API
  fetch('http://localhost:5000/api/providers')
    .then(response => response.json())
    .then(data => {
      setProviders(data);
    })
    .catch(error => {
      console.error('Error fetching providers:', error);
      // Fallback to localStorage if API fails
      const savedProviders = localStorage.getItem('providers');
      if (savedProviders) {
        setProviders(JSON.parse(savedProviders));
      }
    });
}, []);

  const addProvider = (newProvider) => {
  // POST to Flask API
  fetch('http://localhost:5000/api/providers', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newProvider)
  })
    .then(response => response.json())
    .then(data => {
      // Update local state with new provider
      setProviders([...providers, data]);
      
      // Also save to localStorage as backup
      const updatedProviders = [...providers, data];
      localStorage.setItem('providers', JSON.stringify(updatedProviders));
    })
    .catch(error => {
      console.error('Error adding provider:', error);
      alert('Failed to add provider. Please try again.');
    });
};

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage providers={providers} setProviders={setProviders} />} />
        <Route path="/add-provider" element={<AddProvider addProvider={addProvider} />} />
      </Routes>
    </Router>
  );
}

export default App;