import { motion } from "motion/react";
import { Heart, Camera } from "lucide-react";
import { CornerOrnament, FloatingParticles, LeafVine, PulsingHeart } from "./Ornaments";
import image1 from "../../assets/image1.jpeg";
import image2 from "../../assets/image2.jpeg";
import image3 from "../../assets/image3.jpeg";
import image4 from "../../assets/image4.jpeg";
import image5 from "../../assets/image5.jpeg";
import heroPhoto from "../../assets/3f82ff46a505d198a846b3826b9fd21c39d4d446.png";

const photos = [heroPhoto, image1, image2, image3, image4, image5];

export function GallerySection() {
  return (
    <section id="galerie" className="relative py-24 px-6 bg-[#f7f9fc] overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(ellipse at 50% 50%, #4a6fa5 0.5px, transparent 0.5px)`,
          backgroundSize: "24px 24px"
        }}
      />
      <CornerOrnament className="absolute top-6 left-6 opacity-30" />
      <CornerOrnament className="absolute top-6 right-6 opacity-30 -scale-x-100" />
      <CornerOrnament className="absolute bottom-6 left-6 opacity-30 -scale-y-100" />
      <CornerOrnament className="absolute bottom-6 right-6 opacity-30 -scale-x-100 -scale-y-100" />
      <FloatingParticles count={10} color="#4a6fa5" />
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
            Nos souvenirs
          </p>
          <h2
            className="text-4xl md:text-5xl text-[#1a2e4a] mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
          >
            Galerie photos
          </h2>
          <div className="flex items-center justify-center gap-2">
            <LeafVine className="opacity-60" />
            <PulsingHeart className="mx-2 opacity-50" />
            <LeafVine className="opacity-60" flip />
          </div>
        </motion.div>

        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="group relative overflow-hidden rounded-lg cursor-pointer break-inside-avoid"
            >
              <img
                src={photo}
                alt={`Photo ${index + 1}`}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500 rounded-lg"
              />
              <div className="absolute inset-0 bg-[#1a2e4a]/0 group-hover:bg-[#1a2e4a]/20 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-10 flex items-center justify-center gap-2 text-[#7a8a9a]"
          style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 300, fontSize: "0.85rem" }}
        >
          <Camera className="w-4 h-4" />
          D'autres photos seront ajoutées prochainement
        </motion.p>
      </div>
    </section>
  );
}
