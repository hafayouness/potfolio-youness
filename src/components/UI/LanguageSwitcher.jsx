// src/components/UI/LanguageSwitcher.jsx
import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../../contexts/LanguageContext";
import { FiGlobe } from "react-icons/fi";

const LanguageSwitcher = () => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <motion.button
      onClick={toggleLanguage}
      className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-light-gray hover:bg-primary/10 transition-all duration-300"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Changer de langue"
    >
      <FiGlobe className="text-primary" size={18} />
      <span className="font-medium text-dark-text">
        {language === "fr" ? "FR" : "EN"}
      </span>
      <motion.div
        className="w-6 h-3 rounded-full bg-gray-200 relative"
        animate={{ backgroundColor: language === "en" ? "#2563eb" : "#e2e8f0" }}
      >
        <motion.div
          className="w-3 h-3 rounded-full bg-white absolute top-0 shadow-sm"
          animate={{ x: language === "en" ? 12 : 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          style={{ top: 0, left: 0 }}
        />
      </motion.div>
    </motion.button>
  );
};

export default LanguageSwitcher;
