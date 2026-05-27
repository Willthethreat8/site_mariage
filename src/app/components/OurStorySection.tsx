import { motion } from "motion/react";
import { Heart } from "lucide-react";
import couplePhoto from "../../assets/couple-story.jpeg";
import { FloralDivider, DiamondLine, FloatingParticles, MonogramWatermark, LeafVine, PulsingHeart } from "./Ornaments";

export function OurStorySection() {
  return (
    <section id="histoire" className="relative py-24 px-6 bg-white overflow-hidden">
      {/* Subtle diagonal line pattern */}
      <div className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, #4a6fa5 0, #4a6fa5 1px, transparent 0, transparent 50%)`,
          backgroundSize: "24px 24px"
        }}
      />
      <FloatingParticles count={6} color="#4a6fa5" />
      <div className="absolute bottom-10 right-10 pointer-events-none select-none">
        <span style={{ fontFamily: "'Great Vibes', cursive", fontSize: "8rem", color: "#4a6fa5", opacity: 0.03, lineHeight: 1 }}>Amour</span>
      </div>
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p
            className="text-[#4a6fa5] text-sm tracking-[0.3em] uppercase mb-4"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
          >
            Comment tout a commencé
          </p>
          <h2
            className="text-4xl md:text-5xl text-[#1a2e4a] mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
          >
            Notre histoire
          </h2>
          <div className="flex items-center justify-center gap-2">
            <LeafVine className="opacity-60" />
            <PulsingHeart className="mx-2 opacity-50" />
            <LeafVine className="opacity-60" flip />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-14 items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              {/* Double decorative frame */}
              <div className="absolute -inset-4 border border-[#4a6fa5]/15 rounded-sm" />
              <div className="absolute -inset-8 border border-[#4a6fa5]/8 rounded-sm" />
              {/* Corner diamonds */}
              <svg className="absolute -top-10 -left-10 w-5 h-5 text-[#4a6fa5]" viewBox="0 0 20 20" fill="currentColor" opacity={0.3}>
                <path d="M10 0 L20 10 L10 20 L0 10 Z" />
              </svg>
              <svg className="absolute -top-10 -right-10 w-5 h-5 text-[#4a6fa5]" viewBox="0 0 20 20" fill="currentColor" opacity={0.3}>
                <path d="M10 0 L20 10 L10 20 L0 10 Z" />
              </svg>
              <svg className="absolute -bottom-10 -left-10 w-5 h-5 text-[#4a6fa5]" viewBox="0 0 20 20" fill="currentColor" opacity={0.3}>
                <path d="M10 0 L20 10 L10 20 L0 10 Z" />
              </svg>
              <svg className="absolute -bottom-10 -right-10 w-5 h-5 text-[#4a6fa5]" viewBox="0 0 20 20" fill="currentColor" opacity={0.3}>
                <path d="M10 0 L20 10 L10 20 L0 10 Z" />
              </svg>
              <img
                src={couplePhoto}
                alt="Breache & Lord-Yacine"
                className="w-full h-[480px] object-cover rounded-sm"
              />
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <p
              className="text-[#3a4a5a] leading-relaxed"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem" }}
            >
              Notre histoire est née dans la foi, à travers le Message prêché par le Prophète
              William Marrion Branham.
            </p>
            <p
              className="text-[#3a4a5a] leading-relaxed"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem" }}
            >
              C'est au sein de cette conviction commune que nous avons appris à nous découvrir,
              partageant des moments de communion, de prière et d'édification spirituelle.
            </p>
            <p
              className="text-[#3a4a5a] leading-relaxed"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem" }}
            >
              Guidés par les mêmes valeurs et une vision commune de la vie, nous avons avancé
              ensemble avec respect, sincérité et patience.
            </p>
            <p
              className="text-[#3a4a5a] leading-relaxed"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem" }}
            >
              Au fil du temps, cette marche partagée a naturellement laissé place à un amour
              profond, fondé sur la confiance et l'engagement.
            </p>
            <p
              className="text-[#4a6fa5] leading-relaxed italic font-medium"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.25rem" }}
            >
              Après avoir parcouru ce chemin main dans la main, il nous est apparu comme une
              évidence de consacrer notre union par le mariage.
            </p>
            <DiamondLine className="mt-8" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
