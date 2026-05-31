import { useState, useEffect } from 'react';
import { fetchAllCountries } from '../api/countries';

export const useCountries = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadCountries = async () => {
      const result = await fetchAllCountries();
      if (result.success) {
        setCountries(result.data);
      } else {
        setError(result.error);
      }
      setLoading(false);
    };
    loadCountries();
  }, []);

  return { countries, loading, error };
};