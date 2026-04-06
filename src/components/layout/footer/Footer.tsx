import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-top py-10 mt-auto">
      <div className="container-base">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-muted mb-4">
            Создано с использованием <span className="text-accent text-primary">React</span>,{' '}
            <span className="text-accent text-primary">Tailwind CSS</span>,{' '}
            <span className="text-accent text-primary">GSAP</span> и{' '}
            <span className="text-accent text-primary">Framer Motion</span>
          </p>
          <p className="text-muted text-sm">
            © {currentYear} Layout Studio. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
