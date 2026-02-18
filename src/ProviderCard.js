function ProviderCard({ provider, onEdit, onDelete }) {
  const stars = '⭐'.repeat(Math.floor(provider.rating));
  
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
      <div className="h-48 bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
        <span className="text-6xl">{provider.emoji}</span>
      </div>
      
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{provider.name}</h3>
        
        <span className="inline-block bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-sm font-semibold my-3">
          {provider.category}
        </span>
        
        <p className="text-gray-600 mb-2">📍 {provider.location}, Dhaka</p>
        
        <div className="flex items-center gap-2 mb-2">
          <span className="text-yellow-400">{stars}</span>
          <span className="text-gray-600 font-semibold">{provider.rating}</span>
        </div>
        
        <p className="text-green-600 font-bold mb-4">Price: {provider.priceRange}</p>
        
        <div className="flex gap-2">
          <button className="flex-1 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-2 px-4 rounded-lg transition">
            📞 Contact
          </button>
          
          <button 
            onClick={() => onEdit(provider)}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition"
            title="Edit provider"
          >
            ✏️
          </button>
          
          <button 
            onClick={() => onDelete(provider.id)}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition"
            title="Delete provider"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProviderCard;