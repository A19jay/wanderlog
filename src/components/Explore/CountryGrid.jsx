import { CountryCard } from './CountryCard';
import { searchCountries, filterByRegion } from '../../api/countries';

export const CountryGrid = ({
  countries,
  bucketList,
  visited,
  searchQuery,
  selectedRegion,
  onCountrySelect
}) => {
  let filtered = searchCountries(countries, searchQuery);
  filtered = filterByRegion(filtered, selectedRegion);

  if (filtered.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No countries found. Try adjusting your search.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {filtered.map((country) => (
        <CountryCard
          key={country.cca3}
          country={country}
          isBucketed={bucketList.some(c => c.cca3 === country.cca3)}
          isVisited={visited.includes(country.cca3)}
          onClick={() => onCountrySelect(country.cca3)}
        />
      ))}
    </div>
  );
};