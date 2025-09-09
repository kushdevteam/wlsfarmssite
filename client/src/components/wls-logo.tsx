import { motion } from "framer-motion";
import wlsLogoImage from "@assets/ChatGPT Image Sep 1, 2025, 07_22_31 PM (1)_1757417783105.png";

export function WLSLogo() {
  return (
    <motion.div 
      className="inline-block logo-glow"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      <div className="relative" data-testid="wls-logo">
        <motion.img
          src={wlsLogoImage}
          alt="WLS FARMS Logo"
          className="w-48 md:w-56 lg:w-64 h-auto mx-auto"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          data-testid="wls-logo-image"
        />
      </div>
    </motion.div>
  );
}
