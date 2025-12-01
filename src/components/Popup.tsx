import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import MagneticButton from './ui/MagneticButton';

const Popup = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        transition={{ type: 'spring', duration: 0.5 }}
                        className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-[#001233] border border-white/10 shadow-2xl shadow-primary/10"
                    >
                        {/* Decorative Glows */}
                        <div className="absolute -top-20 -left-20 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
                        <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-secondary/20 rounded-full blur-3xl" />

                        <button
                            onClick={() => setIsVisible(false)}
                            className="absolute right-4 top-4 z-10 rounded-full bg-white/5 p-2 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
                        >
                            <X size={20} />
                        </button>

                        <div className="relative z-10 p-8 text-center">
                            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-orange-600 text-white shadow-lg shadow-primary/25">
                                ✨
                            </div>

                            <h2 className="font-heading text-2xl font-bold text-white">
                                Welcome to <span className="text-primary">Business Nesta</span>
                            </h2>

                            <p className="mt-4 text-white/80 leading-relaxed">
                                Ready to transform your business? Get a free consultation with our experts today and start your journey to success.
                            </p>

                            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                                <MagneticButton onClick={() => setIsVisible(false)} className="!py-3">
                                    Get Started
                                </MagneticButton>
                                <button
                                    onClick={() => setIsVisible(false)}
                                    className="rounded-full px-6 py-3 text-sm font-semibold text-white/40 hover:text-white transition-colors"
                                >
                                    Maybe Later
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Popup;
