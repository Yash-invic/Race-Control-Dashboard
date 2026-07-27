import { useState, useEffect } from 'react';
import DriverModal from './DriverModal';

const StandingsTable = ({ standings }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDriver, setSelectedDriver] = useState(null);

  // 1. Favorites State initialized from browser LocalStorage
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('f1_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save to LocalStorage whenever favorites state changes
  useEffect(() => {
    localStorage.setItem('f1_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (e, driverId) => {
    e.stopPropagation(); // Prevent opening the modal when clicking the star
    setFavorites(prev =>
      prev.includes(driverId) ? prev.filter(id => id !== driverId) : [...prev, driverId]
    );
  };

  const filteredStandings = standings.filter((driver) => {
    const driverName = `${driver.Driver.givenName} ${driver.Driver.familyName}`.toLowerCase();
    const teamName = driver.Constructors[0]?.name?.toLowerCase() || '';
    const searchLower = searchTerm.toLowerCase();
    return driverName.includes(searchLower) || teamName.includes(searchLower);
  });

  return (
    <>
      <div className="bg-fs-card border border-slate-700 rounded-sm flex flex-col h-full max-h-[600px]">
        <div className="p-4 border-b border-slate-700 bg-slate-800/50 flex flex-col gap-3 shrink-0">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-white uppercase tracking-wide">Driver Standings</h3>
            <span className="text-xs font-mono text-fs-accent">FAVS: {favorites.length}</span>
          </div>

          <input
            type="text"
            placeholder="Search driver or team..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-fs-dark border border-slate-600 text-slate-200 text-sm rounded-sm px-3 py-2 focus:outline-none focus:border-fs-accent focus:ring-1 focus:ring-fs-accent font-mono transition-all placeholder:text-slate-500"
          />
        </div>

        <div className="overflow-y-auto overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[300px]">
            <thead className="sticky top-0 bg-slate-800/90 backdrop-blur-sm z-10 shadow-sm">
              <tr className="text-slate-400 text-xs uppercase font-mono tracking-wider">
                <th className="p-3 border-b border-slate-700 w-10 text-center">★</th>
                <th className="p-3 border-b border-slate-700 w-12 text-center">Pos</th>
                <th className="p-3 border-b border-slate-700">Driver</th>
                <th className="p-3 border-b border-slate-700">Constructor</th>
                <th className="p-3 border-b border-slate-700 text-right">Pts</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {filteredStandings.length > 0 ? (
                filteredStandings.map((driver) => {
                  const isFav = favorites.includes(driver.Driver.driverId);
                  return (
                    <tr
                      key={driver.Driver.driverId}
                      onClick={() => setSelectedDriver(driver)}
                      className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors group cursor-pointer"
                    >
                      <td className="p-3 text-center" onClick={(e) => toggleFavorite(e, driver.Driver.driverId)}>
                        <button className={`text-base ${isFav ? 'text-fs-warning' : 'text-slate-600 hover:text-slate-400'}`}>
                          ★
                        </button>
                      </td>
                      <td className="p-3 font-mono text-center text-slate-300">
                        {driver.position}
                      </td>
                      <td className="p-3 font-bold text-slate-100 group-hover:text-fs-accent transition-colors">
                        {driver.Driver.givenName} {driver.Driver.familyName}
                      </td>
                      <td className="p-3 text-slate-400">
                        {driver.Constructors[0]?.name || 'N/A'}
                      </td>
                      <td className="p-3 font-mono text-right text-fs-accent font-bold">
                        {driver.points}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-slate-500 font-mono text-sm">
                    NO TELEMETRY MATCHES FOUND
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <DriverModal
        driver={selectedDriver}
        onClose={() => setSelectedDriver(null)}
      />
    </>
  );
};

export default StandingsTable;
