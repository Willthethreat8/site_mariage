import { motion } from "motion/react";
import { Heart } from "lucide-react";
import { OrnamentalQuote, FloralDivider, CornerOrnament, FloatingParticles, MonogramWatermark, LeafVine, WeddingRings, PulsingHeart, DecorativeFrame } from "./Ornaments";

export function WelcomeSection() {
  return (
    <section id="welcome" className="relative py-24 px-6 bg-[#f7f9fc] overflow-hidden">
      {/* Subtle dot pattern background */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #4a6fa5 0.5px, transparent 0)`,
          backgroundSize: "32px 32px"
        }}
      />
      {/* Corner ornaments */}
      <CornerOrnament className="absolute top-6 left-6 opacity-40" />
      <CornerOrnament className="absolute top-6 right-6 opacity-40 -scale-x-100" />
      <CornerOrnament className="absolute bottom-6 left-6 opacity-40 -scale-y-100" />
      <CornerOrnament className="absolute bottom-6 right-6 opacity-40 -scale-x-100 -scale-y-100" />
      <FloatingParticles count={8} color="#4a6fa5" />
      {/* Large monogram watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <MonogramWatermark />
      </div>
      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p
            className="text-[#4a6fa5] text-sm tracking-[0.3em] uppercase mb-4"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
          >
            Bienvenue
          </p>
          <h2
            className="text-4xl md:text-5xl text-[#1a2e4a] mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
          >
            Notre invitation
          </h2>
          <div className="flex items-center justify-center gap-2 mb-12">
            <LeafVine className="opacity-60" />
            <PulsingHeart className="mx-2 opacity-50" />
            <LeafVine className="opacity-60" flip />
          </div>

          <div className="space-y-6 text-left md:text-center relative">
            <OrnamentalQuote className="mx-auto md:mx-auto mb-2" />
            <p
              className="text-[#3a4a5a] leading-relaxed"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem" }}
            >
              Shalom, que Dieu vous bénisse Frères, Sœurs, Parents, Ami(e)s et connaissance.
            </p>
            <p
              className="text-[#3a4a5a] leading-relaxed"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem" }}
            >
              Il est beau ce message de l'heur limité à un seul homme qui a fait de nous son Épouse
              du Seigneur Jésus-Christ.
            </p>
            <p
              className="text-[#3a4a5a] leading-relaxed"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem" }}
            >
              Premièrement nous disons merci à Dieu le père de notre Seigneur Jésus, qui nous bénit de
              toutes bénédictions en Christ et qui nous a fait connaître ce chemin de la vie : son
              programme pour aujourd'hui.
            </p>
            <p
              className="text-[#3a4a5a] leading-relaxed font-medium"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem" }}
            >
              Nous sommes heureux de vous convier à notre mariage.
            </p>
            <DecorativeFrame className="my-8">
            <div className="bg-white border border-[#d0daea] rounded-lg p-6 md:p-8 text-left space-y-4 relative">
              {/* Subtle gradient border top */}
              <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#4a6fa5]/30 to-transparent" />
              <p
                className="text-[#3a4a5a] leading-relaxed"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem" }}
              >
                🇨🇬 <strong>La dot</strong> (mariage traditionnel) se tiendra en République du Congo, précisément à Pointe-Noire,
                le <strong>17 juillet 2026</strong>.
              </p>
              <p
                className="text-[#3a4a5a] leading-relaxed"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem" }}
              >
                🇫🇷 <strong>Le mariage civil</strong>, la <strong>bénédiction nuptiale</strong> ainsi que <strong>l'apéritif</strong> se
                tiendront en France, en Île-de-France, dans la ville de Magny-en-Vexin, au 11 rue Bois-Pierre.
              </p>
              <p
                className="text-[#7a8a9a] italic"
                style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "0.85rem", fontWeight: 400 }}
              >
                Les dates et horaires des cérémonies en Île-de-France vous seront communiqués ultérieurement.
              </p>
            </div>
            </DecorativeFrame>
            <div className="flex justify-center mt-6">
              <WeddingRings />
            </div>
            <p
              className="text-[#4a6fa5] italic text-lg"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem" }}
            >
              Nous serions honorés de votre présence.
            </p>
            <div className="pt-6">
              <FloralDivider className="mx-auto" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
