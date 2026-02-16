import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState,useEffect } from 'react';
import HomePage from './HomePage';
import AddProvider from './AddProvider';

function App() {
  
  const [providers, setProviders] = useState([]);
  useEffect(() => {
  // Load from localStorage when app starts
  const savedProviders = localStorage.getItem('providers');
  
  if (savedProviders) {
    // If data exists, use it
    setProviders(JSON.parse(savedProviders));
  } else {
    const defaultProviders = [
    // If no data, use default providers
    {  
      id: 1,
      name: "Karim Electricals",
      category: "Electrician",
      phone: "01712345678",
      location: "Shyamoli",
      rating: 4.8,
      priceRange: "৳৳",
      emoji: "👨‍🔧"
    },
    {
      id: 2,
      name: "Rahim Plumbing Services",
      category: "Plumber",
      phone: "01798765432",
      location: "Mohammadpur",
      rating: 4.5,
      priceRange: "৳৳",
      emoji: "🚰"
    },
    {
      id: 3,
      name: "Shahana Cleaning Co.",
      category: "Cleaner",
      phone: "01856781234",
      location: "Mirpur-10",
      rating: 5.0,
      priceRange: "৳৳৳",
      emoji: "🧹"
    },
    {
      id: 4,
      name: "Cool Tech AC Service",
      category: "AC Repair",
      phone: "01923456789",
      location: "Gulshan",
      rating: 4.2,
      priceRange: "৳৳",
      emoji: "❄️"
    }
  ];
  setProviders(defaultProviders);
    localStorage.setItem('providers', JSON.stringify(defaultProviders));
  }
  }, []);

  const addProvider = (newProvider) => {
    const updatedProviders = [...providers, newProvider];
    setProviders([...providers, newProvider]);
     // SAVE to localStorage
  localStorage.setItem('providers', JSON.stringify(updatedProviders));
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage providers={providers} />} />
        <Route path="/add-provider" element={<AddProvider addProvider={addProvider} />} />
      </Routes>
    </Router>
  );
}

export default App;