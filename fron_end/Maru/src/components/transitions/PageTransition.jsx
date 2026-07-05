import { motion } from "framer-motion";
import PropTypes from "prop-types";

export function PageTransition({ children, transitionKey }) {
  return (
    <motion.div
      key={transitionKey}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="w-full h-full"
    >
      {children}
    </motion.div>
  );
}

PageTransition.propTypes = {
  children: PropTypes.node.isRequired,
  transitionKey: PropTypes.string.isRequired,
};
