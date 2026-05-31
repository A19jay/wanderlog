export const CountryCard = ({ country, isBucketed, isVisited, onClick }) => {
  const flag = country.flags?.svg || '';
  const name = country.name?.common || 'Unknown';
  const region = country.region || 'N/A';
  const population = country.population
    ? (country.population / 1000000).toFixed(1)
    : '0';

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl cursor-pointer transition transform hover:scale-105"
    >
      {flag && (
        <div className="h-32 bg-gray-200 overflow-hidden">
          <img src={flag} alt={name} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800">{name}</h3>
        <p className="text-sm text-gray-600 mb-2">📍 {region}</p>
        <p className="text-xs text-gray-500">👥 {population}M people</p>
        <div className="flex justify-between mt-3">
          <span className={`text-lg ${isBucketed ? 'text-red-500' : 'text-gray-300'}`}>❤️</span>
          <span className={`text-lg ${isVisited ? 'text-green-500' : 'text-gray-300'}`}>✅</span>
        </div>
      </div>
    </div>
  );
};