export const SearchBar = ({ value, onChange }) => (
  <div className="relative mb-6">
    <input
      type="text"
      placeholder="Search countries..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-3 pl-10 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-teal-600"
    />
    <span className="absolute left-3 top-3 text-gray-400">🔍</span>
  </div>
);