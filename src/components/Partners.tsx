import { motion } from 'framer-motion';

const partners = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  name: `Partner ${i + 1}`,
  note: 'Logo slot',
}));

const Partners = () => {
  return (
    <section id="partners" className="bg-gradient-to-b from-white to-[#f5f8ff] py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#EE4523]">
              Collaboration
            </p>
            <h2 className="font-heading mt-3 text-4xl font-bold text-[#0f172a] sm:text-5xl">
              Our Trusted Partners
            </h2>
            <p className="mt-4 text-lg text-slate-600">Working together to empower businesses</p>
          </motion.div>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />

          <div className="flex gap-8 whitespace-nowrap py-4">
            <div className="flex animate-partner-marquee gap-8">
              {[...partners, ...partners].map((partner, idx) => (
                <motion.div
                  key={`${partner.id}-${idx}`}
                  className="flex h-32 w-48 flex-none items-center justify-center rounded-2xl border border-slate-100 bg-white shadow-lg shadow-slate-100/50 hover:shadow-xl hover:border-[#03518F]/20 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-center opacity-60 hover:opacity-100 transition-opacity duration-300">
                    <div className="mx-auto h-12 w-24 border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center mb-2">
                      <span className="text-[0.6rem] font-bold tracking-widest text-slate-400">LOGO</span>
                    </div>
                    <p className="text-xs font-bold text-[#03518F]">{partner.name}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes partner-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-partner-marquee {
          animation: partner-marquee 40s linear infinite;
        }
        .animate-partner-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default Partners;
