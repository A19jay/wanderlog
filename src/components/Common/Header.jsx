import { useAuth } from '../../hooks/useAuth';
import { useBucketList } from '../../hooks/useBucketList';

export const Header = ({ onNavigate }) => {
  const { user, logout, darkMode, toggleDarkMode } = useAuth();
  const { bucketList, getTotalPopulation } = useBucketList();

  const totalPopulation = getTotalPopulation();
  const worldPopulation = 8000000000;
  const coverage = ((totalPopulation / worldPopulation) * 100).toFixed(2);

  return (
    <header className={`${darkMode ? 'bg-gray-900' : 'bg-teal-600'} text-white p-4 flex justify-between items-center transition`}>
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('explore')}>
        <span className="text-2xl">🌍</span>
        <h1 className="text-2xl font-bold">WanderLog</h1>
      </div>
      <div className="flex items-center gap-6">
        <div className="text-sm">
          <p className="font-semibold">Bucket List: {bucketList.length} 🎒</p>
          <p className="text-xs opacity-80">Coverage: {coverage}%</p>
        </div>
        <button
          onClick={toggleDarkMode}
          className="px-3 py-1 rounded text-lg hover:opacity-80"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
        <div className="flex items-center gap-2">
          <img
            src={`https://i.pravatar.cc/32?u=${user?.id}`}
            alt="profile"
            className="w-8 h-8 rounded-full"
          />
          <button
            onClick={logout}
            className="bg-red-500 px-3 py-1 rounded text-sm hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};