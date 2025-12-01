const announcements = [
  'Startup & MSME advisory',
  'Funds & grants guidance',
  'Digital growth for businesses',
  'Company registration support',
  'Funding & loan consultancy',
  'ISO & FSSAI certification',
];

const AnnouncementTicker = () => {
  return (
    <div className="mt-20 overflow-hidden border-y border-white/20 bg-gradient-to-r from-[#EE4523] via-[#f97316] to-[#03518F] text-white shadow-lg relative z-20">
      <div className="relative flex items-center gap-4 px-4 py-3 sm:px-10 backdrop-blur-sm">
        <div className="flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-widest shadow-inner border border-white/10">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
          </span>
          Live Updates
        </div>
        <div className="relative flex-1 overflow-hidden">
          <div className="ticker-gradient pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#EE4523] via-[#EE4523]/80 to-transparent z-10" />
          <div className="ticker-gradient pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#03518F] via-[#03518F]/80 to-transparent z-10" />
          <div className="ticker-track flex gap-12 whitespace-nowrap text-sm font-bold tracking-wide">
            {[...announcements, ...announcements, ...announcements].map((item, idx) => (
              <span key={idx} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-white/60"></span>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .ticker-track {
          animation: ticker 40s linear infinite;
        }
        .ticker-track:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default AnnouncementTicker;
