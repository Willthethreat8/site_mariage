import { motion } from "motion/react";
import { Hotel, ExternalLink, Users, Heart } from "lucide-react";

const hotels = [
  {
    name: "Hôtel le Marigot",
    capacity: "12 personnes",
    address: "522 Rte de Lotbinière, Vaudreuil-Dorion, QC J7V 0H4, Canada",
    link: "https://www.booking.com/?aid=7986798",
    linkLabel: "Réserver sur Booking"
  },
  {
    name: "Hôtel du Parc",
    capacity: "32 personnes",
    address: "26 Rue de la Sinne, 68100 Mulhouse, France",
    link: "https://www.hotelduparc.com/",
    linkLabel: "Voir le site"
  }
];

export function AccommodationsSection() {
  return (
    <section className="py-24 px-6 bg-[#faf7f2]">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p
            className="text-[#c8956c] text-sm tracking-[0.3em] uppercase mb-4"
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
          >
            Où dormir
          </p>
          <h2
            className="text-4xl md:text-5xl text-[#3d2e1f] mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
          >
            Hébergements
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="w-16 h-px bg-[#c8956c]/40" />
            <Heart className="w-4 h-4 text-[#c8956c] fill-[#c8956c]" />
            <div className="w-16 h-px bg-[#c8956c]/40" />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {hotels.map((hotel, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white border border-[#e8ddd0] rounded-lg p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#c8956c]/10 flex items-center justify-center">
                  <Hotel className="w-5 h-5 text-[#c8956c]" />
                </div>
                <h3
                  className="text-xl text-[#3d2e1f]"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
                >
                  {hotel.name}
                </h3>
              </div>

              <div className="space-y-2 mb-5">
                <div className="flex items-center gap-2 text-[#7a6a5a]">
                  <Users className="w-4 h-4 text-[#c8956c]" />
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "0.9rem" }}>
                    {hotel.capacity}
                  </span>
                </div>
                <p
                  className="text-[#7a6a5a] text-sm leading-relaxed"
                  style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300 }}
                >
                  {hotel.address}
                </p>
              </div>

              <a
                href={hotel.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#c8956c] hover:text-[#b37f58] transition-colors text-sm"
                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 500 }}
              >
                {hotel.linkLabel}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
