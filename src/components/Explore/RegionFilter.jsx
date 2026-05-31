const REGIONS = ['All', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

export const RegionFilter = ({ selectedRegion, onChange }) => (
  <div className="flex flex-wrap gap-2 mb-6">
    {REGIONS.map((region) => (
      <button
        key={region}
        onClick={() => onChange(region)}
        className={`px-4 py-2 rounded-lg font-medium transition ${
          selectedRegion === region
            ? 'bg-teal-600 text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`}
      >
        {region}
      </button>
    ))}
  </div>
);