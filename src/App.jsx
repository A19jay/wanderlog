import { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { BucketListProvider } from './context/BucketListContext';
import { useAuth } from './hooks/useAuth';
import { Auth } from './components/Auth/Auth';
import { Explore } from './components/Explore/Explore';
import { CountryDetail } from './components/CountryDetail/CountryDetail';
import { MainLayout } from './components/Layout/MainLayout';
import { LoadingSpinner } from './components/Common/LoadingSpinner';

function AppContent() {
  const { token, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState('explore');
  const [selectedCountryCode, setSelectedCountryCode] = useState(null);

  if (loading) return <LoadingSpinner />;

  if (!token) {
    return <Auth onSuccess={() => setCurrentPage('explore')} />;
  }

  return (
    <MainLayout onNavigate={setCurrentPage}>
      {currentPage === 'explore' && !selectedCountryCode && (
        <Explore
          onCountrySelect={(code) => {
            setSelectedCountryCode(code);
            setCurrentPage('detail');
          }}
        />
      )}
      {currentPage === 'detail' && selectedCountryCode && (
        <CountryDetail
          countryCode={selectedCountryCode}
          onBack={() => {
            setSelectedCountryCode(null);
            setCurrentPage('explore');
          }}
        />
      )}
    </MainLayout>
  );
}

function App() {
  return (
    <AuthProvider>
      <BucketListProvider>
        <AppContent />
      </BucketListProvider>
    </AuthProvider>
  );
}

export default App;