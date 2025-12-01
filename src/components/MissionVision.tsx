import { motion } from 'framer-motion';

const cards = [
  {
    title: 'Our Mission',
    emoji: '🎯',
    description:
      'To empower startups and businesses with the right guidance, resources, and strategies by providing end-to-end consultancy services. We simplify business processes, reduce challenges, and create opportunities that help entrepreneurs focus on growing their business.',
    gradient: 'from-[#03518F] to-[#02397a]',
    shadow: 'shadow-[#03518F]/30',
  },
  {
    title: 'Our Vision',
    emoji: '🔭',
    description:
      'To become the leading business consultancy in India, recognized for trust, innovation, and results. We envision a future where every entrepreneur has access to the right tools and support to turn ideas into successful enterprises.',
    gradient: 'from-[#EE4523] to-[#d63d1f]',
    shadow: 'shadow-[#EE4523]/30',
  },
];

const MissionVision = () => {
  return (
    <section id="mission-vision" className="bg-white py-24 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#EE4523]">
              Alignment
            </p>
            <h2 className="font-heading mt-3 text-4xl font-bold text-[#0f172a] sm:text-5xl">
              Mission & Vision
            </h2>
          </motion.div>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              className={`group relative overflow-hidden rounded-[32px] bg-gradient-to-br ${card.gradient} p-10 text-white shadow-2xl ${card.shadow}`}
              initial={{ opacity: 0, y: 40, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: index * 0.2, duration: 0.8, type: "spring" }}
              whileHover={{ scale: 1.02, rotateY: index === 0 ? 2 : -2 }}
            >
              {/* Decorative circles */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl transform translate-x-20 -translate-y-20 group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full blur-2xl transform -translate-x-10 translate-y-10" />

              <div className="relative z-10 space-y-6">
                <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-inner text-4xl">
                  {card.emoji}
                </div>

                <h3 className="font-heading text-3xl font-bold tracking-tight">{card.title}</h3>

                <p className="text-lg leading-relaxed text-white/90 font-medium">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
