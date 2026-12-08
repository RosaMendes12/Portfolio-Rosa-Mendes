import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function BackToTop() {

  const [visivel, setVisivel] = useState(false);

  useEffect(() => {

    const verificarScroll = () => {
      setVisivel(window.scrollY > 400);
    };

    window.addEventListener(
      'scroll',
      verificarScroll,
      { passive: true }
    );

    verificarScroll();

    return () => {
      window.removeEventListener(
        'scroll',
        verificarScroll
      );
    };

  }, []);

  const voltarAoTopo = () => {

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

  };

  return (

    <AnimatePresence>

      {visivel && (

        <motion.button
          type="button"
          className="floating-back-to-top"
          onClick={voltarAoTopo}
          aria-label="Voltar ao topo"
          title="Voltar ao topo"
          initial={{ opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 20 }}
          transition={{ duration: 0.25 }}
        >

          <ArrowUp size={24} />

        </motion.button>

      )}

    </AnimatePresence>

  );

}

export default BackToTop;