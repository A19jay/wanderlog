import React, { createContext, useState, useEffect } from 'react';

export const BucketListContext = createContext();

export const BucketListProvider = ({ children }) => {
  const [bucketList, setBucketList] = useState([]);
  const [visited, setVisited] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('bucketList');
    const storedVisited = localStorage.getItem('visited');
    if (stored) setBucketList(JSON.parse(stored));
    if (storedVisited) setVisited(JSON.parse(storedVisited));
  }, []);

  const addToBucket = (countryCode, countryData) => {
    if (!bucketList.find(c => c.cca3 === countryCode)) {
      const newList = [...bucketList, { cca3: countryCode, ...countryData }];
      setBucketList(newList);
      localStorage.setItem('bucketList', JSON.stringify(newList));
    }
  };

  const removeFromBucket = (countryCode) => {
    const newList = bucketList.filter(c => c.cca3 !== countryCode);
    setBucketList(newList);
    localStorage.setItem('bucketList', JSON.stringify(newList));
  };

  const toggleVisited = (countryCode) => {
    if (visited.includes(countryCode)) {
      const newVisited = visited.filter(c => c !== countryCode);
      setVisited(newVisited);
      localStorage.setItem('visited', JSON.stringify(newVisited));
    } else {
      const newVisited = [...visited, countryCode];
      setVisited(newVisited);
      localStorage.setItem('visited', JSON.stringify(newVisited));
    }
  };

  const getTotalPopulation = () => {
    return bucketList.reduce((sum, country) => sum + (country.population || 0), 0);
  };

  return (
    <BucketListContext.Provider
      value={{
        bucketList,
        visited,
        addToBucket,
        removeFromBucket,
        toggleVisited,
        getTotalPopulation
      }}
    >
      {children}
    </BucketListContext.Provider>
  );
};