function CategoryCard({ emoji, name, onClick }) {
  return (
    <div 
      onClick={onClick}
      className="bg-white border-2 border-gray-200 rounded-lg p-6 text-center hover:shadow-lg hover:border-cyan-500 transition cursor-pointer"
    >
      <div className="text-5xl mb-3">{emoji}</div>
      <h3 className="text-xl font-semibold text-gray-800">{name}</h3>
    </div>
  );
}

export default CategoryCard;