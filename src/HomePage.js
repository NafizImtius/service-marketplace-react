import { useState } from 'react';
import { Link } from 'react-router-dom';
import ProviderCard from './ProviderCard';
import CategoryCard from './CategoryCard';
import Footer from './Footer';

function HomePage( {providers}){

  
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    { id: 1, name: "Electrician", emoji: "⚡" },
    { id: 2, name: "Plumber", emoji: "🚰" },
    { id: 3, name: "AC Repair", emoji: "❄️" },
    { id: 4, name: "Locksmith", emoji: "🔒" },
    { id: 5, name: "Cleaner", emoji: "🧹" },
    { id: 6, name: "Lift", emoji: "🛗" }
  ];

  const handleCategoryClick = (categoryName) => {
    setSearchTerm(categoryName);
  };

  const filteredProviders = providers.filter(provider => {
    const term = searchTerm.toLowerCase();
    return (
      provider.name.toLowerCase().includes(term) ||
      provider.category.toLowerCase().includes(term) ||
      provider.location.toLowerCase().includes(term)
    );
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-cyan-600 text-white p-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">Fix Everything</Link>
        <div className="flex gap-6">
          <Link to="/" className="hover:underline">HOME</Link>
          <Link to="/add-provider" className="hover:underline">ADD PROVIDER</Link>
        </div>
      </nav>

      {/* Hero with Search */}
      <section className="bg-gradient-to-r from-cyan-500 to-blue-500 py-20 text-center">
        <h1 className="text-5xl font-bold text-white mb-4">
          Find Trusted Service Providers in Dhaka
        </h1>
        <p className="text-xl text-white mb-8">
          Connect with electricians, plumbers and more
        </p>
        
        <div className="mt-8 max-w-2xl mx-auto px-4">
          <div className="flex gap-2">
          <input 
            type="text"
            placeholder="Search by name, category, or location..."
            className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-lg focus:border-cyan-600 focus:outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button onClick={()=>setSearchTerm("")}
          className="bg-red-400 hover:bg-red-500 text-white px-6 py-4  rounded-lg font-semibold">
            Clear
          </button>
        </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-4">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
          Browse Services
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
          {categories.map(category => (
            <CategoryCard 
              key={category.id}
              emoji={category.emoji}
              name={category.name}
              onClick={() => handleCategoryClick(category.name)}
            />
          ))}
        </div>
      </section>

      {/* Providers Section */}
      <section className="py-16 px-4 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-10">
          Featured Providers
        </h2>
       <p className="text-center text-xl font-bold text-gray-600 mb-6">
           Showing {filteredProviders.length} {filteredProviders.length === 1 ? 'provider' : 'providers'}
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {filteredProviders.length > 0 ? (
            filteredProviders.map(provider => (
              <ProviderCard key={provider.id} provider={provider} />
            ))
          ) : (
            <div className="col-span-full text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-gray-700 mb-2">
                No providers found
              </h3>
              <p className="text-gray-500">Try searching for something else</p>
            </div>
          )}
        </div>
      </section>
      <Footer />

    </div>
  );
}

export default HomePage;