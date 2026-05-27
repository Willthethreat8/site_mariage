import { Heart } from "lucide-react";
import { FloralDivider, WeddingRings, FloatingParticles } from "./Ornaments";

export function FooterSection() {
  return (
    <footer className="relative overflow-hidden">
      {/* Footer content */}
      <div className="bg-[#1a2e4a] py-16 px-6 text-center relative overflow-hidden">
        <FloatingParticles count={10} color="#8ab4f8" />
        {/* Decorative top border */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#8ab4f8]/30 to-transparent" />
        <div className="max-w-2xl mx-auto relative z-10">
          <h3
            className="text-3xl md:text-4xl text-white/90 mb-2"
            style={{ fontFamily: "'Great Vibes', cursive" }}
          >
            Breache & Lord-Yacine
          </h3>
          <p
            className="text-[#8ab4f8] text-sm tracking-[0.2em] mb-6"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}
          >
            17 Juillet 2026
          </p>

          <div className="flex justify-center mb-8">
            <WeddingRings color="#8ab4f8" />
          </div>

          <div className="mb-8">
            <FloralDivider className="mx-auto" color="#8ab4f8" />
          </div>

          <p
            className="text-white/50 text-xs tracking-wide mb-2"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}
          >
            Contact :{" "}
            <a href="mailto:contact@breache-lord.amour" className="text-[#8ab4f8]/70 hover:text-[#8ab4f8] transition-colors">
              contact@breache-lord.amour
            </a>
          </p>
          <p
            className="text-white/30 text-xs"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}
          >
            © 2026 Breache NKELA & Lord-Yacine Ngoma — Fait avec amour
          </p>
        </div>
      </div>
    </footer>
  );
}
