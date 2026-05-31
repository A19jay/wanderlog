const COUNTRIES_API = 'https://restcountries.com/v3.1';

const COUNTRIES_FIELDS = [
  'name',
  'cca3',
  'flags',
  'region',
  'population',
  'capital',
  'currencies',
  'languages',
  'borders',
  'timezones'
];

export const fetchAllCountries = async () => {
  try {
    const fieldsQuery = COUNTRIES_FIELDS.join(',');
    const response = await fetch(
      `${COUNTRIES_API}/all?fields=${fieldsQuery}`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch countries');
    }

    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    console.error('Countries fetch error:', error);
    return { success: false, error: 'Failed to fetch countries' };
  }
};

export const fetchCountryByCode = async (code) => {
  try {
    const fieldsQuery = COUNTRIES_FIELDS.join(',');
    const response = await fetch(
      `${COUNTRIES_API}/alpha/${code}?fields=${fieldsQuery}`
    );

    if (!response.ok) {
      throw new Error('Country not found');
    }

    const data = await response.json();
    return { success: true, data: Array.isArray(data) ? data[0] : data };
  } catch (error) {
    console.error('Country fetch error:', error);
    return { success: false, error: 'Country not found' };
  }
};

export const searchCountries = (countries, query) => {
  if (!query.trim()) return countries;
  
  return countries.filter(c =>
    c.name?.common?.toLowerCase().includes(query.toLowerCase()) ||
    c.cca3?.toLowerCase().includes(query.toLowerCase())
  );
};

export const filterByRegion = (countries, region) => {
  if (region === 'All') return countries;
  return countries.filter(c => c.region === region);
};