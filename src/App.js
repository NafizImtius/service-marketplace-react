import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import HomePage from './HomePage';
import AddProvider from './AddProvider';

function App() {
  const [providers, setProviders] = useState([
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
  ]);

  const addProvider = (newProvider) => {
    setProviders([...providers, newProvider]);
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