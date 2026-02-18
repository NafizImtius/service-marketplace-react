import { useState } from 'react';

function EditProviderModal({ provider, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: provider.name,
    category: provider.category,
    phone: provider.phone,
    location: provider.location,
    rating: provider.rating,
    priceRange: provider.priceRange
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(provider.id, formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Edit Provider</h2>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">
              Provider Name *
            </label>
            <input 
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-cyan-500 focus:outline-none"
              required
            />
          </div>

          {/* Category */}
          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">
              Category *
            </label>
            <select 
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-cyan-500 focus:outline-none"
              required
            >
              <option value="Electrician">⚡ Electrician</option>
              <option value="Plumber">🔧 Plumber</option>
              <option value="AC Repair">❄️ AC/Fridge Repair</option>
              <option value="Locksmith">🔒 Locksmith</option>
              <option value="Cleaner">🧹 House Cleaning</option>
              <option value="Lift">🛗 Lift Technician</option>
            </select>
          </div>

          {/* Phone */}
          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">
              Phone Number *
            </label>
            <input 
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-cyan-500 focus:outline-none"
              required
            />
          </div>

          {/* Location */}
          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">
              Location *
            </label>
            <select 
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-cyan-500 focus:outline-none"
              required
            >
              <option value="Shyamoli">Shyamoli</option>
              <option value="Mohammadpur">Mohammadpur</option>
              <option value="Mirpur-10">Mirpur-10</option>
              <option value="Gulshan">Gulshan</option>
              <option value="Banani">Banani</option>
              <option value="Dhanmondi">Dhanmondi</option>
            </select>
          </div>

          {/* Rating */}
          <div className="mb-4">
            <label className="block text-gray-700 font-semibold mb-2">
              Rating
            </label>
            <input 
              type="number"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              min="0"
              max="5"
              step="0.1"
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-cyan-500 focus:outline-none"
            />
          </div>

          {/* Price Range */}
          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">
              Price Range
            </label>
            <select 
              name="priceRange"
              value={formData.priceRange}
              onChange={handleChange}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-cyan-500 focus:outline-none"
            >
              <option value="৳">৳ (Budget)</option>
              <option value="৳৳">৳৳ (Moderate)</option>
              <option value="৳৳৳">৳৳৳ (Premium)</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button 
              type="submit"
              className="flex-1 bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 rounded-lg transition"
            >
              Save Changes
            </button>
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-bold py-3 rounded-lg transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditProviderModal;