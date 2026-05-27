import { Heart, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import coupleImage from "../../assets/3f82ff46a505d198a846b3826b9fd21c39d4d446.png";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-sky-400 via-orange-200 to-yellow-100">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-orange-200/30 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-40 right-20 w-40 h-40 bg-sky-300/30 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.3, 1],
            x: [0, -40, 0],
            y: [0, -50, 0]
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-1/2 left-1/3 w-48 h-48 bg-yellow-200/20 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 15, repeat: Infinity }}
        />
      </div>

      {/* Floating hearts */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [-20, -40, -20],
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2
          }}
        >
          <Heart className="w-6 h-6 text-orange-300 fill-orange-200" />
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        {/* Photo des mariés */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-200 via-sky-200 to-yellow-100 rounded-3xl blur-2xl opacity-60 animate-pulse"></div>
            <img 
              src={coupleImage}
              alt="Les mariés"
              className="relative w-80 h-96 md:w-96 md:h-[28rem] object-cover rounded-3xl border-8 border-white shadow-2xl"
            />
            <motion.div
              className="absolute -top-4 -right-4 bg-gradient-to-r from-orange-400 to-sky-400 rounded-full p-4 shadow-xl"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles className="w-8 h-8 text-white" />
            </motion.div>
          </div>
        </motion.div>

        {/* Names */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-orange-200 via-sky-200 to-yellow-200 mb-4 drop-shadow-2xl" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Lord Yacine & Breaché
          </h1>
          <div className="flex items-center justify-center gap-4">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Heart className="w-10 h-10 fill-orange-200 text-orange-300" />
            </motion.div>
            <p className="text-3xl md:text-4xl font-light text-yellow-700">
              se marient
            </p>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.75 }}
            >
              <Heart className="w-10 h-10 fill-orange-200 text-orange-300" />
            </motion.div>
          </div>
        </motion.div>

        {/* Date */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mb-12"
        >
          <div className="inline-block bg-white/10 backdrop-blur-md rounded-3xl px-12 py-6 border-2 border-white/30 shadow-2xl">
            <p className="text-5xl md:text-6xl text-white font-serif">17 Juillet 2026</p>
          </div>
        </motion.div>

        {/* Welcome Message */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="bg-white/15 backdrop-blur-xl rounded-3xl p-8 md:p-12 border-2 border-white/30 shadow-2xl max-w-3xl mx-auto"
        >
          <p className="text-2xl md:text-3xl text-white leading-relaxed font-light mb-4">
            "L'amour est patient, l'amour est plein de bonté"
          </p>
          <p className="text-xl text-orange-400 italic mb-6">
            - 1 Corinthiens 13:4
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-200 via-sky-200 to-yellow-200 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-white/95 leading-relaxed">
            Nous avons la joie immense de vous inviter à célébrer notre union devant Dieu et nos proches.
            Votre présence illuminera cette journée bénie et rendra notre bonheur complet ! 🎉
          </p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-16"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-8 h-12 border-3 border-orange-200 rounded-full mx-auto flex items-start justify-center p-2"
          >
            <motion.div 
              className="w-2 h-4 bg-orange-200 rounded-full"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}