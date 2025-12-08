import { motion } from "framer-motion";

type AnimatedTitleProps = {
  wrapperClassName?: string;
  titleClassName?: string;
};

export default function AnimatedTitle({
  wrapperClassName = "",
  titleClassName = "",
}: AnimatedTitleProps) {
  return (
    <div
      className={`w-full flex justify-center mt-10 select-none ${wrapperClassName}`}
    >
      <motion.h1
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className={`
          text-5xl font-extrabold text-red-600 
          drop-shadow-[0_0_20px_rgba(255,0,0,0.7)] 
          tracking-wider
          ${titleClassName}
        `}
      >
        NetflixGPT
      </motion.h1>

      <div className="relative">
        <motion.div
          className="absolute w-2 h-2 bg-red-500 rounded-full shadow-[0_0_10px_#f00]"
          initial={{ x: -100, y: -20, opacity: 0 }}
          animate={{ x: 150, y: 20, opacity: [0, 1, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1 }}
        />
      </div>
    </div>
  );
}


