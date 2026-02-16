import { useState } from 'react';
import { useNavigate } from 'react-router-dom';  // Add this import
import { Link } from 'react-router-dom';
import Footer from './Footer'; 



function AddProvider({ addProvider }) {  // Receive function as prop
  const navigate = useNavigate(); // For redirecting after submit
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    category: '',
    phone: '',
    location: '',
    skillLevel: '',
    description: ''
  });


 // Emoji mapping based on category
  const categoryEmojis = {
    'Electrician': '👨‍🔧',
    'Plumber': '🚰',
    'AC Repair': '❄️',
    'Locksmith': '🔒',
    'Cleaner': '🧹',
    'Lift': '🛗'
  };
  const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};
const [phoneError, setPhoneError] = useState('');

 const handleSubmit = (e) => {
  e.preventDefault();
  
  // PHONE VALIDATION (do this FIRST, before creating newProvider)
  const phone = formData.phone;
  const validPrefixes = ['015', '016', '017', '018', '019'];
  const startsWithValid = validPrefixes.some(prefix => phone.startsWith(prefix));
  
  if (phone.length !== 11 || !startsWithValid) {
    setPhoneError('Phone must be 11 digits starting with 015/016/017/018/019');
    return; // Stop here if invalid
  }
  setPhoneError(''); // Clear error if valid
  
  // NOW create new provider object
  const newProvider = {
    id: Date.now(),
    name: formData.name,
    category: formData.category,
    phone: formData.phone,
    location: formData.location,
    rating: 4.0,
    priceRange: formData.skillLevel === 'Junior' ? '৳' : formData.skillLevel === 'Professional' ? '৳৳' : '৳৳৳',
    emoji: categoryEmojis[formData.category] || '🔧'
  };
  
  addProvider(newProvider);
  alert('Provider added successfully!');
  navigate('/');
};
    
  
    
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-cyan-600 text-white p-4 flex justify-between items-center">
        <div className="text-2xl font-bold">Fix Everything</div>
      </nav>

      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Add New Provider</h1>
          <p className="text-gray-600 mb-8">Fill in the details to add a service provider</p>

          <form onSubmit={handleSubmit}>
            {/* Provider Name */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Provider Name *
              </label>
              <input 
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g., Karim Electricals"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-cyan-500 focus:outline-none"
                required
              />
            </div>

            {/* Business Name */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Business Name (Optional)
              </label>
              <input 
                type="text"
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
                placeholder="e.g., Karim's Electrical Services"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-cyan-500 focus:outline-none"
              />
            </div>

            {/* Category */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Service Category *
              </label>
              <select 
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-cyan-500 focus:outline-none"
                required
              >
                <option value="">-- Select Category --</option>
                <option value="Electrician">⚡ Electrician</option>
                <option value="Plumber">🔧 Plumber</option>
                <option value="AC Repair">❄️ AC/Fridge Repair</option>
                <option value="Locksmith">🔒 Locksmith</option>
                <option value="Cleaner">🧹 House Cleaning</option>
                <option value="Lift">🛗 Lift Technician</option>
              </select>
            </div>

            {/* Phone */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Phone Number *
              </label>
              <input 
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="01712345678"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-cyan-500 focus:outline-none"
                required
              />
              {phoneError && (
                <p className="text-red-600 text-sm mt-2">{phoneError}</p>
              )}
            </div>
            {/* Location */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Neighborhood *
              </label>
              <select 
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-cyan-500 focus:outline-none"
                required
              >
                <option value="">-- Select Neighborhood --</option>
                <option value="Shyamoli">Shyamoli</option>
                <option value="Mohammadpur">Mohammadpur</option>
                <option value="Mirpur-10">Mirpur-10</option>
                <option value="Gulshan">Gulshan</option>
                <option value="Banani">Banani</option>
                <option value="Dhanmondi">Dhanmondi</option>
              </select>
            </div>

            {/* Skill Level */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Skill Level *
              </label>
              <div className="flex gap-6">
                <label className="flex items-center cursor-pointer">
                  <input 
                    type="radio" 
                    name="skillLevel" 
                    value="Junior"
                    checked={formData.skillLevel === "Junior"}
                    onChange={handleChange}
                    className="mr-2" 
                    required
                  />
                  <span>Junior</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input 
                    type="radio" 
                    name="skillLevel" 
                    value="Professional"
                    checked={formData.skillLevel === "Professional"}
                    onChange={handleChange}
                    className="mr-2"
                  />
                  <span>Professional</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input 
                    type="radio" 
                    name="skillLevel" 
                    value="Premium"
                    checked={formData.skillLevel === "Premium"}
                    onChange={handleChange}
                    className="mr-2"
                  />
                  <span>Premium</span>
                </label>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Description (Optional)
              </label>
              <textarea 
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                placeholder="Tell us about your services, experience, etc."
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-cyan-500 focus:outline-none resize-none"
              />
            </div>

            {/* Submit */}
            <button 
              type="submit"
              className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-6 rounded-lg transition"
            >
              Add Provider
            </button>
          </form>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default AddProvider;
