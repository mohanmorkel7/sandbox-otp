import React from "react";
import { Trash2 } from "lucide-react";
import { motion } from "framer-motion";

const AnimatedDeleteButton = () => {
  return (
    <motion.button
      whileHover={{ scale: 1.2, rotate: -10 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="p-2 rounded-full bg-red-100 hover:bg-red-200"
      aria-label="Delete"
    >
      <Trash2 color="#e11d48" size={24} />
    </motion.button>
  );
};

export default AnimatedDeleteButton;
