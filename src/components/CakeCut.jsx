import { motion } from "framer-motion";
import Lottie from "lottie-react";
import cakeAnimation from "../lotties/cake.json";
import confetti from "canvas-confetti";

export default function CakeCut({ onCut }) {
    const handleClick = () => {
        confetti({ particleCount: 150, spread: 70 });
        onCut();
    };


    return (
        <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="flex flex-col items-center"
        >
            <Lottie animationData={cakeAnimation} loop className="w-60" />


            <button
                onClick={handleClick}
                className="mt-4 px-6 py-3 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-full shadow-lg"
            >
                Cut Cake 🎂
            </button>
        </motion.div>
    );
}