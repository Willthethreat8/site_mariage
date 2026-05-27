import { motion } from "motion/react";
import { Car, Bus, Heart } from "lucide-react";
import { CornerOrnament, LeafVine, PulsingHeart, FloatingParticles } from "./Ornaments";

export function InfoSection() {
  return (
    <section className="relative py-24 px-6 bg-[#f7f9fc] overflow-hidden">
      {/* Subtle ring pattern background */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle, #4a6fa5 1px, transparent 1px)`,
          backgroundSize: "48px 48px"
        }}
      />
      <CornerOrnament className="absolute top-6 left-6 opacity-30" />
      <CornerOrnament className="absolute top-6 right-6 opacity-30 -scale-x-100" />
      <CornerOrnament className="absolute bottom-6 left-6 opacity-30 -scale-y-100" />
      <CornerOrnament className="absolute bottom-6 right-6 opacity-30 -scale-x-100 -scale-y-100" />
      <FloatingParticles count={6} color="#4a6fa5" />
      <div className="max-w-4xl mx-auto relative z-10">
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
            Bon à savoir
          </p>
          <h2
            className="text-4xl md:text-5xl text-[#1a2e4a] mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
          >
            Informations pratiques
          </h2>
          <div className="flex items-center justify-center gap-2">
            <LeafVine className="opacity-60" />
            <PulsingHeart className="mx-2 opacity-50" />
            <LeafVine className="opacity-60" flip />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Parking */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white border border-[#d0daea] rounded-lg p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#4a6fa5]/40 to-transparent" />
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-12 rounded-full bg-[#4a6fa5]/10 flex items-center justify-center">
                <Car className="w-6 h-6 text-[#4a6fa5]" />
              </div>
              <h3
                className="text-2xl text-[#1a2e4a]"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
              >
                Parking
              </h3>
            </div>
            <ul className="space-y-3">
              <li
                className="text-[#5a6a7a] flex items-start gap-2"
                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "0.95rem" }}
              >
                <span className="text-[#4a6fa5] mt-1">•</span>
                Stationnement limité sur place
              </li>
              <li
                className="text-[#5a6a7a] flex items-start gap-2"
                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "0.95rem" }}
              >
                <span className="text-[#4a6fa5] mt-1">•</span>
                Possibilité de se garer le long de la rue selon disponibilité
              </li>
            </ul>
          </motion.div>

          {/* Transport */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-white border border-[#d0daea] rounded-lg p-8"
          >
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-12 rounded-full bg-[#4a6fa5]/10 flex items-center justify-center">
                <Bus className="w-6 h-6 text-[#4a6fa5]" />
              </div>
              <h3
                className="text-2xl text-[#1a2e4a]"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
              >
                Transport
              </h3>
            </div>
            <ul className="space-y-3">
              <li
                className="text-[#5a6a7a] flex items-start gap-2"
                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "0.95rem" }}
              >
                <span className="text-[#4a6fa5] mt-1">•</span>
                Bus
              </li>
              <li
                className="text-[#5a6a7a] flex items-start gap-2"
                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "0.95rem" }}
              >
                <span className="text-[#4a6fa5] mt-1">•</span>
                Taxi
              </li>
              <li
                className="text-[#5a6a7a] flex items-start gap-2"
                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "0.95rem" }}
              >
                <span className="text-[#4a6fa5] mt-1">•</span>
                Voitures personnelles
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
