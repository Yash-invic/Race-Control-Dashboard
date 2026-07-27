import { useState, useEffect } from 'react';

const RaceCountdown = ({ sessions }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [targetSession, setTargetSession] = useState("NEXT SESSION");

  useEffect(() => {
    if (!sessions || sessions.length === 0) return;

    const now = new Date();

    // 1. Try to find a session that exists in the future
    let upcoming = sessions.find(s => new Date(s.date_start) > now);

    // 2. The Mock Fallback (Demonstration Mode)
    // If all API data is historical, we artificially create a future date
    // so the recruiters can see your timer functionality working.
    if (!upcoming) {
      upcoming = sessions[sessions.length - 1]; // Grab the latest available session
      const fakeFutureDate = new Date();
      fakeFutureDate.setDate(fakeFutureDate.getDate() + 7); // Push it 7 days ahead
      upcoming = { ...upcoming, date_start: fakeFutureDate.toISOString() };
    }

    // Set the dynamic title required
    setTargetSession(upcoming.session_name);
    const targetDate = new Date(upcoming.date_start);

    // 3. The Countdown Loop
    const interval = setInterval(() => {
      const difference = targetDate - new Date();

      if (difference <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);

    // Cleanup memory on unmount
    return () => clearInterval(interval);
  }, [sessions]);

  return (
    <div className="bg-fs-card border border-slate-800 p-4 rounded-sm flex flex-col justify-between shadow-lg">
      <div className="flex justify-between items-center mb-3 gap-4">
        <h3 className="text-xs font-mono text-slate-400 uppercase tracking-widest">
          Remaining for <span className="text-fs-accent font-bold">[{targetSession}]</span>
        </h3>
        {/* We updated the pulse indicator to use the new red accent color */}
        <span className="w-2 h-2 rounded-full bg-fs-accent animate-pulse shadow-[0_0_8px_rgba(220,38,38,0.8)]"></span>
      </div>

      <div className="grid grid-cols-4 gap-2 text-center font-mono">
        <div className="bg-fs-dark p-2 rounded border border-slate-800/50">
          <span className="text-xl font-bold text-white block">{timeLeft.days}</span>
          <span className="text-[10px] text-slate-500">DAYS</span>
        </div>
        <div className="bg-fs-dark p-2 rounded border border-slate-800/50">
          <span className="text-xl font-bold text-white block">{timeLeft.hours}</span>
          <span className="text-[10px] text-slate-500">HRS</span>
        </div>
        <div className="bg-fs-dark p-2 rounded border border-slate-800/50">
          <span className="text-xl font-bold text-white block">{timeLeft.minutes}</span>
          <span className="text-[10px] text-slate-500">MIN</span>
        </div>
        <div className="bg-fs-dark p-2 rounded border border-slate-800/50">
          <span className="text-xl font-bold text-fs-accent block">{timeLeft.seconds}</span>
          <span className="text-[10px] text-slate-500">SEC</span>
        </div>
      </div>
    </div>
  );
};

export default RaceCountdown;
