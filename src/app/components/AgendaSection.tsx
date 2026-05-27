import { motion } from "motion/react";
import { Heart, Globe, Landmark, Church, GlassWater } from "lucide-react";
import { FloralDivider, LeafVine, PulsingHeart, FloatingParticles, DecorativeFrame } from "./Ornaments";

const events = [
  {
    icon: Globe,
    date: "17 Juillet 2026",
    title: "La Dot (Mariage traditionnel)",
    place: "Pointe-Noire, République du Congo",
    detail: "Cérémonie traditionnelle en famille",
    flag: "🇨🇬"
  },
  {
    icon: Landmark,
    date: "Date communiquée ultérieurement",
    title: "Mariage civil",
    place: "Île-de-France",
    detail: "Cérémonie civile officielle",
    flag: "🇫🇷"
  },
  {
    icon: Church,
    date: "Date communiquée ultérieurement",
    title: "Bénédiction nuptiale",
    place: "11 rue Bois-Pierre, Magny-en-Vexin 95420",
    detail: "Bénédiction devant Dieu et nos proches",
    flag: "⛪"
  },
  {
    icon: GlassWater,
    date: "À partir de 17h environ",
    title: "Apéritif",
    place: "11 rue Bois-Pierre, Magny-en-Vexin 95420",
    detail: "Apéritif convivial en parcelle privée",
    flag: "🥂"
  }
];

export function AgendaSection() {
  return (
    <section id="programme" className="py-24 px-6 bg-white relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #4a6fa5 1px, transparent 0)`,
          backgroundSize: "40px 40px"
        }}
      />

      <FloatingParticles count={8} color="#4a6fa5" />
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p
            className="text-[#4a6fa5] text-sm tracking-[0.3em] uppercase mb-4"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
          >
            Les cérémonies
          </p>
          <h2
            className="text-4xl md:text-5xl text-[#1a2e4a] mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
          >
            Programme du mariage
          </h2>
          <div className="flex items-center justify-center gap-2">
            <LeafVine className="opacity-60" />
            <PulsingHeart className="mx-2 opacity-50" />
            <LeafVine className="opacity-60" flip />
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-[#4a6fa5]/20 md:-translate-x-px" />

          <div className="space-y-12">
            {events.map((event, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12 ${
                  idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot with pulse */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 mt-2 md:mt-0">
                  <div className="w-3 h-3 bg-[#4a6fa5] rounded-full ring-4 ring-white relative">
                    <div className="absolute inset-0 rounded-full bg-[#4a6fa5]/30 animate-ping" style={{ animationDuration: '3s' }} />
                  </div>
                </div>

                {/* Date badge - on one side */}
                <div className={`md:w-1/2 pl-14 md:pl-0 ${idx % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12"}`}>
                  <span className="text-2xl mr-2">{event.flag}</span>
                  <span
                    className="inline-block text-[#4a6fa5] text-sm tracking-wide"
                    style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
                  >
                    {event.date}
                  </span>
                </div>

                {/* Card - on the other side */}
                <div className={`md:w-1/2 pl-14 md:pl-0 ${idx % 2 === 0 ? "md:pl-12" : "md:pr-12"}`}>
                  <div className="bg-[#f7f9fc] rounded-lg p-6 shadow-sm border border-[#d0daea]/50 hover:shadow-md transition-shadow relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#4a6fa5]/40 to-transparent" />
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-[#4a6fa5]/10 flex items-center justify-center">
                        <event.icon className="w-5 h-5 text-[#4a6fa5]" />
                      </div>
                      <h3
                        className="text-xl text-[#1a2e4a]"
                        style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
                      >
                        {event.title}
                      </h3>
                    </div>
                    <p
                      className="text-[#5a6a7a] mb-2"
                      style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "0.9rem" }}
                    >
                      📍 {event.place}
                    </p>
                    <p
                      className="text-[#4a6fa5]/70 italic text-sm"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {event.detail}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* End ornament */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-16"
          >
            <FloralDivider className="mx-auto" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
