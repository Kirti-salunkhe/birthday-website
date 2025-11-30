import { useState } from "react";
import CakeCut from "./components/CakeCut";
import BirthdayPopup from "./components/BirthdayPopup";
import Timeline from "./components/Timeline";
import { motion } from "framer-motion";


export default function App() {
  const [showPopup, setShowPopup] = useState(false);
  const [showTimeline, setShowTimeline] = useState(false);
  const [age,setAge]=useState(4)


  const handleCakeCut = () => {
     age<28  ? setAge(age=>age+1) : setAge(5)
    console.log("helloo",age)
    setShowPopup(true);
   
  };


  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-200 to-yellow-100 flex flex-col items-center justify-center p-4 text-center">
      <motion.h1
        className="text-4xl font-bold text-pink-700 drop-shadow mb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        🎉 Happy  {age<28 ? age+1 : 5}th  Birthday Panku 🎂
      </motion.h1>


      <CakeCut onCut={handleCakeCut} />


      {showPopup && <BirthdayPopup onClose={() => setShowPopup(false)} age={age} />}
      {/* {showTimeline && <Timeline />} */}
    </div>
  );
}
