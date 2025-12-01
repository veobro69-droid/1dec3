import { motion } from 'framer-motion';
import RevealText from './ui/RevealText';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#000a1f] pt-32 pb-12 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 mb-24">
          <div>
            <RevealText
              text="Let's build something extraordinary together."
              className="font-heading text-4xl md:text-6xl font-bold leading-tight mb-8 text-white"
            />
            <div className="flex flex-col gap-4">
              <a href="mailto:info@businessnesta.com" className="text-xl text-white/60 hover:text-primary transition-colors w-fit">
                info@businessnesta.com
              </a>
              <a href="tel:+919660030903" className="text-xl text-white/60 hover:text-primary transition-colors w-fit">
                +91 96600 30903
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="font-heading text-sm font-bold uppercase tracking-widest text-secondary mb-6">Sitemap</h4>
              <ul className="space-y-4">
                {['Home', 'About', 'Services', 'Contact'].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                      className="text-white/80 hover:text-primary transition-colors"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-heading text-sm font-bold uppercase tracking-widest text-secondary mb-6">Socials</h4>
              <ul className="space-y-4">
                {['LinkedIn', 'Twitter', 'Instagram', 'Facebook'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-white/80 hover:text-primary transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-end border-t border-white/5 pt-8">
          <div className="mb-4 md:mb-0">
            <h2 className="font-heading text-[12vw] leading-none font-bold text-white/5 select-none pointer-events-none">
              NESTA
            </h2>
          </div>
          <div className="flex gap-8 text-sm text-white/40">
            <p>&copy; {currentYear} Business Nesta LLP</p>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
