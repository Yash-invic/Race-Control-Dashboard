// We pass 'session' as a "prop" (property) so the component knows what data to display
const SessionCard = ({ session }) => {

  // Helper function to format the ISO date string into readable text
  const formatDate = (dateString) => {
    const options = { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    // Flat design: Solid borders, no heavy shadows, distinct background
    <div className="bg-fs-card border border-slate-700 p-4 flex flex-col justify-between hover:border-fs-accent/50 transition-colors">

      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-white uppercase tracking-wide">
            {session.session_name}
          </h3>
          <p className="text-sm text-fs-accent font-mono mt-1">
            {session.circuit_short_name}, {session.country_code}
          </p>
        </div>

        {/* Status Indicator */}
        <span className="px-2 py-1 text-[10px] font-mono bg-slate-800 text-slate-300 border border-slate-600 rounded-sm">
          YEAR: {session.year}
        </span>
      </div>

      <div className="space-y-2 mt-auto">
        <div className="flex justify-between text-xs font-mono border-b border-slate-700/50 pb-1">
          <span className="text-slate-400">START</span>
          <span className="text-slate-200">{formatDate(session.date_start)}</span>
        </div>
        <div className="flex justify-between text-xs font-mono">
          <span className="text-slate-400">END</span>
          <span className="text-slate-200">{formatDate(session.date_end)}</span>
        </div>
      </div>

    </div>
  );
};

export default SessionCard;
