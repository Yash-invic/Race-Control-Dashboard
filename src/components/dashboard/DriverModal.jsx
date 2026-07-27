const DriverModal = ({ driver, onClose }) => {
  // Guard Clause: If no driver is selected, render absolutely nothing to the DOM.
  if (!driver) return null;

  return (
    // The Backdrop: Covers the entire screen, dimming everything else.
    // z-50 ensures it sits on top of all other UI elements.
    <div
      className="fixed inset-0 bg-fs-dark/80 backdrop-blur-sm z-50 flex justify-center items-center p-4"
      onClick={onClose} // Clicking the background closes the modal
    >
      {/* The Modal Card */}
      {/* e.stopPropagation() prevents clicks inside the card from triggering the background's onClose */}
      <div
        className="bg-fs-card border border-slate-600 rounded-sm w-full max-w-lg shadow-2xl overflow-hidden animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Section */}
        <div className="bg-slate-800 p-4 border-b border-slate-700 flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-white uppercase tracking-wider">
              {driver.Driver.givenName} {driver.Driver.familyName}
            </h2>
            <div className="text-fs-accent font-mono text-sm mt-1">
              {driver.Constructors[0]?.name || 'Independent'}
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-1"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Data Grid Section */}
        <div className="p-6 grid grid-cols-2 gap-4 text-sm font-mono text-slate-300">
          <div className="bg-slate-800/50 p-3 rounded-sm border border-slate-700/50">
            <span className="text-slate-500 block text-xs mb-1">NATIONALITY</span>
            <span className="text-white text-lg">{driver.Driver.nationality}</span>
          </div>

          <div className="bg-slate-800/50 p-3 rounded-sm border border-slate-700/50">
            <span className="text-slate-500 block text-xs mb-1">CHAMPIONSHIP POS</span>
            <span className="text-white text-lg font-bold">P{driver.position}</span>
          </div>

          <div className="bg-slate-800/50 p-3 rounded-sm border border-slate-700/50">
            <span className="text-slate-500 block text-xs mb-1">TOTAL POINTS</span>
            <span className="text-fs-accent text-lg font-bold">{driver.points}</span>
          </div>

          <div className="bg-slate-800/50 p-3 rounded-sm border border-slate-700/50">
            <span className="text-slate-500 block text-xs mb-1">RACE WINS</span>
            <span className="text-white text-lg">{driver.wins}</span>
          </div>
        </div>

        {/* Action Bar */}
        <div className="p-4 border-t border-slate-700 bg-slate-800/30 flex justify-end">
          <button
            onClick={onClose}
            className="bg-fs-dark hover:bg-slate-800 border border-slate-600 text-white px-4 py-2 text-sm font-mono rounded-sm transition-colors"
          >
            CLOSE TELEMETRY
          </button>
        </div>
      </div>
    </div>
  );
};

export default DriverModal;
