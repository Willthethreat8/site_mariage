import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import coupleImage from "../../assets/3f82ff46a505d198a846b3826b9fd21c39d4d446.png";
import { FloatingParticles, MonogramWatermark, WeddingRings } from "./Ornaments";
import { useCountdown } from "../../hooks/useCountdown";
import { WEDDING_DATE, NAV_ITEMS, COUPLE } from "../../config/wedding";

export function BannerSection() {
  const countdown = useCountdown(WEDDING_DATE);

  return (
    <section className="relative h-screen min-h-[750px] flex items-center justify-center overflow-hidden">
      {/* Background image — on n'y touche plus */}
      <div className="absolute inset-0">
        <img
          src={coupleImage}
          alt="Les mariés"
          className="w-full h-full object-cover"
          style={{ objectPosition: "center 20%" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a2e4a]/40 via-black/20 to-[#1a2e4a]/60" />
      </div>

      {/* Sticky nav */}
      <nav className="absolute top-0 left-0 right-0 z-20 flex justify-center gap-6 md:gap-10 py-5 px-4 bg-gradient-to-b from-black/30 to-transparent">
        {["Accueil", "Histoire", "Programme", "RSVP", "Galerie"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase().replace("é", "e")}`}
            className="text-white/80 hover:text-white text-xs tracking-[0.15em] uppercase transition-colors"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 400 }}
          >
            {item}
          </a>
        ))}
      </nav>

      {/* Floating sparkles */}
      <FloatingParticles count={15} color="#ffffff" />

      {/* Decorative corner frames */}
      <div className="absolute top-20 left-6 md:left-12 w-24 h-24 border-l-[1px] border-t-[1px] border-white/20 z-10" />
      <div className="absolute top-20 right-6 md:right-12 w-24 h-24 border-r-[1px] border-t-[1px] border-white/20 z-10" />
      <div className="absolute bottom-20 left-6 md:left-12 w-24 h-24 border-l-[1px] border-b-[1px] border-white/20 z-10" />
      <div className="absolute bottom-20 right-6 md:right-12 w-24 h-24 border-r-[1px] border-b-[1px] border-white/20 z-10" />

      {/* Large monogram watermark */}
      <div className="absolute inset-0 flex items-center justify-center z-[5] overflow-hidden">
        <MonogramWatermark color="#ffffff" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto" id="accueil">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-white/90 text-lg md:text-xl tracking-[0.3em] uppercase mb-6"
          style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}
        >
          Nous nous marions
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-5xl md:text-7xl lg:text-8xl text-white mb-4"
          style={{ fontFamily: "'Great Vibes', cursive" }}
        >
          Breache & Lord-Yacine
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex justify-center my-6"
        >
          <WeddingRings color="#ffffff" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="text-white text-xl md:text-2xl tracking-wide mb-10"
          style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 300 }}
        >
          17 Juillet 2026
        </motion.p>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="flex justify-center gap-4 md:gap-8 mb-10"
        >
          {Object.entries(countdown).map(([label, value], idx) => (
            <div key={label} className="flex flex-col items-center">
              <div className="relative">
                <span
                  className="text-3xl md:text-5xl text-white font-light tabular-nums"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {String(value).padStart(2, "0")}
                </span>
              </div>
              <span
                className="text-white/60 text-[10px] md:text-xs tracking-[0.2em] uppercase mt-1"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {label}
              </span>
              {idx < 3 && (
                <span className="absolute translate-x-[calc(100%+0.5rem)] md:translate-x-[calc(100%+1rem)] top-1/2 -translate-y-1/2 text-white/30 text-lg hidden">:</span>
              )}
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.a
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.7 }}
          href="#rsvp"
          className="inline-block border border-white/60 text-white px-8 py-3 text-sm tracking-[0.2em] uppercase hover:bg-white hover:text-[#1a2e4a] transition-all duration-300"
          style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 400 }}
        >
          Confirmer ma présence
        </motion.a>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center cursor-pointer"
          onClick={() => document.getElementById("welcome")?.scrollIntoView({ behavior: "smooth" })}
        >
          <ChevronDown className="w-5 h-5 text-white/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
