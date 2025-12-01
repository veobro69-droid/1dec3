import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface ClickableImageProps {
    src: string;
    alt: string;
    className?: string;
}

const ClickableImage: React.FC<ClickableImageProps> = ({ src, alt, className = '' }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <motion.div
                className={`relative cursor-pointer overflow-hidden ${className}`}
                onClick={() => setIsOpen(true)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
            >
                <motion.img
                    src={src}
                    alt={alt}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                    layoutId={`image-${src}`}
                />
                <div className="absolute inset-0 bg-black/0 transition-colors hover:bg-black/10" />
            </motion.div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
                        onClick={() => setIsOpen(false)}
                    >
                        <motion.button
                            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
                            onClick={(e) => {
                                e.stopPropagation();
                                setIsOpen(false);
                            }}
                        >
                            <X size={24} />
                        </motion.button>
                        <motion.img
                            src={src}
                            alt={alt}
                            className="max-h-[90vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
                            layoutId={`image-${src}`}
                            onClick={(e) => e.stopPropagation()}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default ClickableImage;
