import { motion } from "framer-motion";
import { EASE_PREMIUM } from "@/utils/motion";

export const RevealSection = ({
  children,
  className = "",
  delay = 0,
  y = 24,
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.55, delay, ease: EASE_PREMIUM }}
    className={className}
  >
    {children}
  </motion.div>
);

export const StaggerGrid = ({ children, className = "", stagger = 0.06 }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.1 }}
    variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren: stagger,
        },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

export const StaggerItem = ({ children, className = "" }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, ease: EASE_PREMIUM },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);
