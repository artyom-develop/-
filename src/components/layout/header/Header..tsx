import { motion } from 'framer-motion';

export default function Header() {
  return (
    <header className="border-bottom py-5">
      <div className="container-base flex-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-2xl font-bold m-0">
            <span className="text-primary">Layout</span> Studio
          </h1>
        </motion.div>

        <motion.nav
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex gap-8 items-center"
        >
          <a href="#" className="no-underline text-text font-medium hover:text-primary transition-base">
            Home
          </a>
          <a href="#" className="no-underline text-text font-medium hover:text-primary transition-base">
            About
          </a>
          <a href="#" className="no-underline text-text font-medium hover:text-primary transition-base">
            Contact
          </a>
        </motion.nav>
      </div>
    </header>
  );
}
