import { useState, useEffect } from 'react';
import { fetchCountryByCode } from '../../api/countries';
import { useBucketList } from '../../hooks/useBucketList';
import { LoadingSpinner } from '../Common/LoadingSpinner';

export const CountryDetail = ({ countryCode, onBack }) => {
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { bucketList, visited, addToBucket, removeFromBucket, toggleVisited } = useBucketList();

  useEffect(() => {
    const loadCountry = async () => {
      const result = await fetchCountryByCode(countryCode);
      if (result.success) {
        setCountry(result.data);
      } else {
        setError(result.error);
      }
      setLoading(false);
    };
    loadCountry();
  }, [countryCode]);

  if (loading) return <LoadingSpinner />;
  if (error || !country) return <div className="text-red-600 text-center py-12">{error}</div>;

  const isBucketed = bucketList.some(c => c.cca3 === country.cca3);
  const isVisited = visited.includes(country.cca3);

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className="mb-6 px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 text-sm font-medium"
      >
        ← Back
      </button>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {country.flags?.svg && (
          <div className="h-64 bg-gray-200 overflow-hidden">
            <img src={country.flags.svg} alt={country.name.common} className="w-full h-full object-cover" />
          </div>
        )}

        <div className="p-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">{country.name.common}</h1>
          <p className="text-gray-600 mb-6">📍 {country.capital?.[0] || 'N/A'}</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 py-4 border-y">
            <div>
              <p className="text-gray-500 text-sm">Capital</p>
              <p className="text-lg font-semibold">{country.capital?.[0] || 'N/A'}</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Population</p>
              <p className="text-lg font-semibold">{(country.population / 1000000).toFixed(1)}M</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Region</p>
              <p className="text-lg font-semibold">{country.region}</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Languages</p>
              <p className="text-lg font-semibold">
                {country.languages ? Object.values(country.languages).slice(0, 2).join(', ') : 'N/A'}
              </p>
            </div>
          </div>

          {country.borders && country.borders.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-800 mb-3">Neighboring Countries</h3>
              <div className="flex flex-wrap gap-2">
                {country.borders.map((border) => (
                  <span key={border} className="bg-teal-100 text-teal-800 px-3 py-1 rounded-full text-sm">
                    {border}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-3">
            <button
              onClick={() => isBucketed ? removeFromBucket(country.cca3) : addToBucket(country.cca3, country)}
              className={`w-full py-3 rounded-lg font-bold text-white transition ${
                isBucketed
                  ? 'bg-red-500 hover:bg-red-600'
                  : 'bg-red-400 hover:bg-red-500'
              }`}
            >
              {isBucketed ? '❌ Remove from Bucket List' : '❤️ Add to Bucket List'}
            </button>

            <button
              onClick={() => toggleVisited(country.cca3)}
              className={`w-full py-3 rounded-lg font-bold text-white transition ${
                isVisited
                  ? 'bg-green-600 hover:bg-green-700'
                  : 'bg-teal-600 hover:bg-teal-700'
              }`}
            >
              {isVisited ? '✅ Mark as Visited' : '📍 Mark as Visited'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};