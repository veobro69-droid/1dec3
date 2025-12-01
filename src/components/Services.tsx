import { motion } from 'framer-motion';
import RevealText from './ui/RevealText';

const services = [
  { icon: '📜', title: 'Startup India Certificates', desc: 'Official recognition & tax benefits' },
  { icon: '🌱', title: 'Seed Funding', desc: 'Capital to kickstart your venture' },
  { icon: '📉', title: 'Tax Exemption', desc: 'Maximize your profits legally' },
  { icon: '🏆', title: 'ISO Certificate', desc: 'International quality standards' },
  { icon: '🌍', title: 'IEC Certificate', desc: 'Import/Export licensing' },
  { icon: '🏭', title: 'MSME Certificate', desc: 'Small enterprise benefits' },
  { icon: '🎁', title: 'Grant Funds', desc: 'Non-repayable government grants' },
  { icon: '💼', title: 'Business Loan', desc: 'Capital for expansion' },
  { icon: '🏗️', title: 'Project Loan', desc: 'Funding for large projects' },
  { icon: '🛡️', title: 'CGTMSE', desc: 'Credit guarantee scheme' },
  { icon: '🤝', title: 'CGSS', desc: 'Credit guarantee for startups' },
  { icon: '💰', title: 'Mudra Loan', desc: 'Micro-units development' },
  { icon: '🌾', title: 'Agricultural Loan', desc: 'Farming & agri-business support' },
  { icon: '🍎', title: 'FSSAI', desc: 'Food safety licensing' },
  { icon: '📈', title: 'Digital Marketing', desc: 'Grow your online presence' },
  { icon: '💻', title: 'Website Development', desc: 'Professional web solutions' },
  { icon: '🎨', title: 'Logo Design', desc: 'Brand identity creation' },
  { icon: '®️', title: 'Trademark', desc: 'Protect your brand assets' },
  { icon: '🤖', title: 'AI Solutions', desc: 'Automate with artificial intelligence' },
  { icon: '✅', title: 'WhatsApp Blue Tick', desc: 'Verified business status' },
];

const Services = () => {
  return (
    <section id="services" className="relative py-32 bg-surface">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-20 text-center">
          <RevealText
            text="Our Comprehensive Services"
            className="font-heading text-4xl font-bold uppercase text-white sm:text-6xl mb-6 justify-center"
          />
          <p className="max-w-2xl mx-auto text-xl text-white/60">
            We offer an end-to-end ecosystem of services to support your business at every stage of its lifecycle.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 p-6 hover:bg-white/10 hover:border-primary/50 transition-all duration-300 shadow-lg hover:shadow-primary/20"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity text-6xl grayscale group-hover:grayscale-0">
                {service.icon}
              </div>

              <div className="relative z-10">
                <div className="mb-4 text-4xl bg-gradient-to-br from-white/10 to-white/5 w-14 h-14 rounded-xl flex items-center justify-center border border-white/10 shadow-inner">
                  {service.icon}
                </div>
                <h3 className="font-heading text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
