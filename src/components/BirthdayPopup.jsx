import { motion } from "framer-motion";
import { useEffect } from "react";
import { birthdayWishes } from "./wishes";

export default function BirthdayPopup({ onClose ,age}) {
  useEffect(() => {
    const t = setTimeout(() => {
      //onClose();
    }, 1500); // auto close after 1.5 sec

    return () => clearTimeout(t);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-40 flex items-center justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-white p-6 rounded-2xl shadow-xl text-center max-w-sm"
        initial={{ scale: 0.6 }}
        animate={{ scale: 1 }}
      >
        <h2 className="text-xl font-bold mb-2">🎁 Make a Wish ✨</h2>
        <p className="text-gray-700">{birthdayWishes[age-5]}</p>
      </motion.div>
    </motion.div>
  );
}
