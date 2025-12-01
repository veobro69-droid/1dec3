import { motion } from 'framer-motion';
import RevealText from './ui/RevealText';

const stats = [
  { label: 'Clients Served', value: '500+' },
  { label: 'Funds Raised', value: '₹100Cr+' },
  { label: 'Years Experience', value: '10+' },
  { label: 'Success Rate', value: '98%' },
];

const About = () => {
  return (
    <section id="about" className="relative py-32 overflow-hidden bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10 rounded-3xl overflow-hidden border border-white/10 bg-surface/50 backdrop-blur-xl p-8 md:p-12"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/20 rounded-full blur-3xl" />

              <h3 className="font-heading text-3xl font-bold text-white mb-6">Our Mission</h3>
              <p className="text-white/80 text-lg leading-relaxed mb-8">
                "To make business success easier, faster, and sustainable for every entrepreneur."
              </p>

              <h3 className="font-heading text-3xl font-bold text-white mb-6">Our Vision</h3>
              <p className="text-white/80 text-lg leading-relaxed">
                "To be the most trusted partner for businesses worldwide, bridging the gap between ambition and achievement."
              </p>
            </motion.div>

            {/* Decorative Elements */}
            <div className="absolute -top-6 -left-6 w-full h-full border border-primary/30 rounded-3xl -z-10" />
            <div className="absolute -bottom-6 -right-6 w-full h-full border border-secondary/30 rounded-3xl -z-10" />
          </div>

          <div>
            <div className="mb-8">
              <span className="text-secondary font-bold tracking-widest uppercase text-sm">Who We Are</span>
            </div>

            <RevealText
              text="Your strategic partner in business evolution."
              className="font-heading text-4xl md:text-5xl font-bold text-white mb-8 leading-tight"
            />

            <div className="space-y-6 text-lg text-white/70 font-light">
              <p>
                At <span className="text-white font-medium">Business Nesta</span>, we don't just consult; we co-create success. We believe every business deserves the right guidance to navigate the complex landscape of modern commerce.
              </p>
              <p>
                From newly registered startups to established enterprises, we provide an end-to-end ecosystem of support. Whether it's securing funding, navigating compliance, or crafting a digital identity, we are the engine behind your growth.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="border-l-2 border-primary pl-6"
                >
                  <h4 className="font-heading text-4xl font-bold text-white">{stat.value}</h4>
                  <p className="text-sm text-white/50 uppercase tracking-wider mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
