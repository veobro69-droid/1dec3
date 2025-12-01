import { motion } from 'framer-motion';

const values = [
  { emoji: '🛡️', title: 'Trust & Integrity', description: 'Transparent and dependable at every step' },
  { emoji: '🎯', title: 'Client Success First', description: 'Your growth is our priority' },
  { emoji: '💡', title: 'Innovation & Excellence', description: 'Creative solutions for modern challenges' },
  { emoji: '🤝', title: 'Collaboration & Partnership', description: 'Working hand-in-hand with clients' },
  { emoji: '📈', title: 'Continuous Growth', description: 'Always learning and improving' },
];

const CoreValues = () => {
  return (
    <section id="values" className="bg-gradient-to-b from-[#f5f8ff] to-white py-24 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#EE4523]">Values</p>
            <h2 className="font-heading mt-3 text-4xl font-bold text-[#0f172a] sm:text-5xl">Our Core Values</h2>
            <p className="mt-4 text-lg text-slate-600">The principles that guide everything we do</p>
          </motion.div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              className="glass-card group rounded-[2rem] p-6 text-center relative overflow-hidden"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#03518F]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10">
                <div className="mb-4 flex h-16 w-16 mx-auto items-center justify-center rounded-2xl bg-white shadow-md text-3xl group-hover:scale-110 transition-transform duration-300">
                  {value.emoji}
                </div>
                <h3 className="font-heading mt-4 text-lg font-bold text-[#03518F]">{value.title}</h3>
                <p className="mt-3 text-sm font-medium text-slate-500 leading-relaxed">{value.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreValues;
