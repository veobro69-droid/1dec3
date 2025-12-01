import { useState } from 'react';
import { motion } from 'framer-motion';
import MagneticButton from './ui/MagneticButton';
import RevealText from './ui/RevealText';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const servicesList = [
  'Startup India', 'Seed Funding', 'Tax Exemption', 'ISO Certificate',
  'Grant Funds', 'Business Loan', 'Digital Marketing', 'Website Dev'
];

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '', email: '', phone: '', company: '', message: '', services: [] as string[]
  });

  const handleServiceToggle = (service: string) => {
    setFormState(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle submit
    setFormState({ name: '', email: '', phone: '', company: '', message: '', services: [] });
  };

  return (
    <section id="contact" className="relative py-32 bg-surface">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <RevealText
              text="Get in Touch"
              className="font-heading text-5xl md:text-7xl font-bold text-white mb-6"
            />
            <p className="text-xl text-white/60 mb-12 max-w-md">
              Ready to take your business to the next level? Reach out to our experts today.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-white/40 uppercase tracking-wider mb-1">Call Us</p>
                  <a href="tel:+919660030903" className="block text-xl text-white font-medium hover:text-primary transition-colors">+91 96600 30903</a>
                  <a href="tel:+919660020702" className="block text-xl text-white font-medium hover:text-primary transition-colors">+91 96600 20702</a>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-black transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-white/40 uppercase tracking-wider mb-1">Email Us</p>
                  <a href="mailto:info@businessnesta.com" className="text-xl text-white font-medium hover:text-secondary transition-colors">info@businessnesta.com</a>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white group-hover:bg-white group-hover:text-background transition-colors">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-white/40 uppercase tracking-wider mb-1">Visit Us</p>
                  <p className="text-lg text-white/80 leading-relaxed">
                    123 Business Park, Innovation Hub,<br />
                    Sector 62, Noida, UP - 201301
                  </p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10 backdrop-blur-xl shadow-2xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Name</label>
                  <input
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Phone</label>
                  <input
                    type="tel"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                    placeholder="+91..."
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Email</label>
                <input
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Interested In</label>
                <div className="grid grid-cols-2 gap-2">
                  {servicesList.map(service => (
                    <button
                      key={service}
                      type="button"
                      onClick={() => handleServiceToggle(service)}
                      className={`text-left px-3 py-2 rounded-lg text-sm transition-all ${formState.services.includes(service)
                          ? 'bg-primary text-white'
                          : 'bg-white/5 text-white/60 hover:bg-white/10'
                        }`}
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Message</label>
                <textarea
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                  placeholder="Tell us about your project..."
                />
              </div>

              <MagneticButton type="submit" className="w-full justify-center">
                Send Message
              </MagneticButton>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
