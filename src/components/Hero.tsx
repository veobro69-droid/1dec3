import { motion } from 'framer-motion';
import MagneticButton from './ui/MagneticButton';
import RevealText from './ui/RevealText';

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Aurora Background */}
      <div className="aurora-bg" />

      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8 flex justify-center"
        >
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium uppercase tracking-widest text-secondary backdrop-blur-md shadow-lg shadow-secondary/10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            Premium Business Consultancy
          </div>
        </motion.div>

        <h1 className="font-heading text-6xl font-bold uppercase tracking-tighter sm:text-8xl lg:text-9xl drop-shadow-2xl">
          <RevealText text="Business" className="justify-center text-white" />
          <RevealText text="Nesta" className="justify-center text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] animate-gradient" delay={0.2} />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mx-auto mt-8 max-w-2xl text-lg text-white/80 sm:text-xl font-light leading-relaxed"
        >
          Empowering entrepreneurs with <span className="text-secondary font-medium">strategic guidance</span>, <span className="text-secondary font-medium">funding solutions</span>, and <span className="text-secondary font-medium">digital growth</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row"
        >
          <MagneticButton
            onClick={() => scrollToSection('contact')}
            className="!bg-primary hover:!bg-orange-600 !text-white !border-none !shadow-lg !shadow-primary/30"
          >
            Get Free Consultation
          </MagneticButton>

          <MagneticButton
            variant="ghost"
            onClick={() => scrollToSection('services')}
            className="!border-white/20 !bg-white/5 hover:!bg-white/10"
          >
            View Our Services
          </MagneticButton>
        </motion.div>
      </div>

      {/* Floating 3D Elements */}
      <div className="absolute top-1/4 left-10 w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-2xl opacity-20 blur-xl animate-float" style={{ animationDelay: '0s' }} />
      <div className="absolute bottom-1/4 right-10 w-32 h-32 bg-gradient-to-br from-secondary to-primary rounded-full opacity-20 blur-xl animate-float" style={{ animationDelay: '2s' }} />
    </section>
  );
};

export default Hero;
