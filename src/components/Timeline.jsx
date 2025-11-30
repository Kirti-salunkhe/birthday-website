import { motion } from "framer-motion";


export default function Timeline() {
    const messages = [];
    for (let age = 5; age <= 28; age++) {
        messages.push({
            age,
            text: `Happy ${age}th Birthday Panku 🎉 Stay happy, healthy and keep growing ❤️`,
        });
    }


    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 w-full max-w-md mx-auto space-y-2"
        >
            {messages.map((m) => (
                <div
                    key={m.age}
                    className="p-3 rounded-xl bg-white shadow border-l-4 border-pink-400"
                >
                    <p className="font-semibold text-pink-600">Age {m.age}</p>
                    <p className="text-gray-700">{m.text}</p>
                </div>
            ))}
        </motion.div>
    );
}