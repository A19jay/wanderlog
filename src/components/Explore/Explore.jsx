import { useState } from 'react';
import { useCountries } from '../../hooks/useCountries';
import { useBucketList } from '../../hooks/useBucketList';
import { SearchBar } from './SearchBar';
import { RegionFilter } from './RegionFilter';
import { CountryGrid } from './CountryGrid';
import { LoadingSpinner } from '../Common/LoadingSpinner';

export const Explore = ({ onCountrySelect }) => {
  const { countries, loading, error } = useCountries();
  const { bucketList, visited } = useBucketList();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [sortBy, setSortBy] = useState('name'); // 'name', 'population', 'area'

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="text-red-600 text-center py-12">{error}</div>;

  // Sort countries
  let sorted = [...countries].sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.common.localeCompare(b.name.common);
    } else if (sortBy === 'population') {
      return (b.population || 0) - (a.population || 0);
    } else if (sortBy === 'area') {
      return (b.area || 0) - (a.area || 0);
    }
    return 0;
  });

  return (
    <div className="max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Explore Countries</h2>
      
      <SearchBar value={searchQuery} onChange={setSearchQuery} />
      <RegionFilter selectedRegion={selectedRegion} onChange={setSelectedRegion} />
      
      {/* Sort buttons */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setSortBy('name')}
          className={`px-4 py-2 rounded-lg font-medium ${
            sortBy === 'name'
              ? 'bg-teal-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          📝 By Name
        </button>
        <button
          onClick={() => setSortBy('population')}
          className={`px-4 py-2 rounded-lg font-medium ${
            sortBy === 'population'
              ? 'bg-teal-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          👥 By Population
        </button>
        <button
          onClick={() => setSortBy('area')}
          className={`px-4 py-2 rounded-lg font-medium ${
            sortBy === 'area'
              ? 'bg-teal-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          📍 By Area
        </button>
      </div>

      <CountryGrid
        countries={sorted}
        bucketList={bucketList}
        visited={visited}
        searchQuery={searchQuery}
        selectedRegion={selectedRegion}
        onCountrySelect={onCountrySelect}
      />
    </div>
  );
};