import { useFetch } from '../hooks/useFetch';
import { fetchRecentSessions, fetchDriverStandings } from '../services/api';
import SessionCard from '../components/dashboard/SessionCard';
import StandingsTable from '../components/dashboard/StandingsTable';
import RaceCountdown from '../components/dashboard/RaceCountdown';

const Dashboard = () => {
  const { data: sessionsData, isLoading: sessionsLoading, error: sessionsError } = useFetch(fetchRecentSessions);
  const { data: standingsData, isLoading: standingsLoading, error: standingsError } = useFetch(fetchDriverStandings);

  if (sessionsLoading || standingsLoading) {
    return (
      <div className="flex items-center justify-center h-64">
         <div className="animate-pulse font-mono text-lg text-fs-accent bg-fs-card px-6 py-3 border border-fs-accent/20 rounded">
           [ INITIALIZING DATA STREAMS... ]
         </div>
      </div>
    );
  }

  if (sessionsError || standingsError) {
    return (
      <div className="bg-fs-card border-l-4 border-fs-danger p-4 my-4 rounded">
        <h3 className="text-fs-danger font-bold uppercase tracking-wider">System Failure</h3>
        <p className="font-mono text-sm mt-1 text-slate-300">
          ERR_CONNECTION: {sessionsError || standingsError}
        </p>
      </div>
    );
  }

  const recentSessions = sessionsData ? sessionsData.slice(0, 3) : [];

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-fs-card pb-4 gap-4">
        <div>
          <h2 className="text-2xl font-bold">Race Control</h2>
          <p className="text-sm text-slate-400 mt-1">Live weekend data & championship status</p>
        </div>
        {/* Render the Countdown timer widget at the top */}
        <div className="w-full md:w-auto">
          <RaceCountdown sessions={sessionsData} />
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-mono text-sm text-slate-400 uppercase tracking-widest border-b border-slate-700 pb-2">
            Session Overview
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentSessions.map((session) => (
              <SessionCard key={session.session_key} session={session} />
            ))}
          </div>
        </div>

        <div className="lg:col-span-1">
          {standingsData && <StandingsTable standings={standingsData} />}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
