import { useContext } from 'react';
import { BucketListContext } from '../context/BucketListContext';

export const useBucketList = () => {
  const context = useContext(BucketListContext);
  if (!context) {
    throw new Error('useBucketList must be used within BucketListProvider');
  }
  return context;
};