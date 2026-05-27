import { Church, MapPin, Clock, Music, Users, Sparkles, PartyPopper } from "lucide-react";
import { motion } from "motion/react";

const programItems = [
  {
    icon: Users,
    title: "Mairie",
    time: "10h00",
    location: "Hôtel de Ville, 123 Avenue de la République, 75001 Paris",
    description: "Cérémonie civile en présence de la famille proche",
    color: "from-blue-500 to-cyan-500",
    bgColor: "from-blue-50 to-cyan-50"
  },
  {
    icon: Church,
    title: "Cérémonie Religieuse",
    time: "14h30",
    location: "Église Saint-Pierre, 45 Rue de l'Église, 75001 Paris",
    description: "Messe de mariage et échange des vœux devant Dieu",
    color: "from-purple-500 to-pink-500",
    bgColor: "from-purple-50 to-pink-50"
  },
  {
    icon: Sparkles,
    title: "Réception",
    time: "17h00",
    location: "Domaine des Roses, 789 Route de Versailles, 78000 Versailles",
    description: "Vin d'honneur, photos et moments de partage",
    color: "from-fuchsia-500 to-rose-500",
    bgColor: "from-fuchsia-50 to-rose-50"
  },
  {
    icon: Music,
    title: "Soirée",
    time: "20h00",
    location: "Domaine des Roses, 789 Route de Versailles, 78000 Versailles",
    description: "Dîner, danses et célébration jusqu'au bout de la nuit",
    color: "from-orange-500 to-amber-500",
    bgColor: "from-orange-50 to-amber-50"
  }
];

export function ProgramSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-pink-50 via-purple-50 to-fuchsia-50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 right-10 text-pink-300/20"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <PartyPopper className="w-32 h-32" />
        </motion.div>
        <motion.div
          className="absolute bottom-40 left-10 text-purple-300/20"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          <Sparkles className="w-40 h-40" />
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block mb-6"
          >
            <PartyPopper className="w-16 h-16 text-fuchsia-600 mx-auto" />
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-600 via-purple-600 to-pink-600 mb-6">
            Programme du Jour
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-20 h-1 bg-gradient-to-r from-pink-500 to-fuchsia-500 rounded-full"></div>
            <Sparkles className="w-6 h-6 text-fuchsia-500" />
            <div className="w-20 h-1 bg-gradient-to-r from-fuchsia-500 to-purple-500 rounded-full"></div>
          </div>
          <p className="text-2xl text-purple-700 mt-4">
            Une journée de joie et de bénédictions 🎊
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical gradient line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-400 via-purple-500 via-pink-500 to-orange-400 transform -translate-x-1/2 rounded-full shadow-lg"></div>

          {/* Program Items */}
          <div className="space-y-16">
            {programItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ x: index % 2 === 0 ? -50 : 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex flex-col md:flex-row gap-8 items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Content Card */}
                <div className="md:w-1/2 w-full">
                  <motion.div
                    whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 1 : -1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className={`bg-gradient-to-br ${item.bgColor} rounded-3xl p-8 shadow-xl border-2 border-white hover:shadow-2xl transition-shadow ${
                      index % 2 === 0 ? 'md:text-right' : 'md:text-left'
                    }`}
                  >
                    <div className={`flex items-center gap-4 mb-6 ${
                      index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'
                    } justify-start`}>
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                        className={`bg-gradient-to-br ${item.color} p-5 rounded-2xl shadow-lg`}
                      >
                        <item.icon className="w-8 h-8 text-white" />
                      </motion.div>
                      <h3 className="text-4xl font-serif bg-gradient-to-r ${item.color} bg-clip-text text-transparent">
                        {item.title}
                      </h3>
                    </div>
                    
                    <div className="space-y-4">
                      <div className={`flex items-center gap-3 text-purple-700 ${
                        index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'
                      } justify-start`}>
                        <Clock className="w-6 h-6" />
                        <span className="text-2xl font-semibold">{item.time}</span>
                      </div>
                      
                      <div className={`flex items-start gap-3 text-purple-600 ${
                        index % 2 === 0 ? 'md:justify-end md:text-right' : 'md:justify-start md:text-left'
                      } justify-start text-left`}>
                        <MapPin className="w-6 h-6 flex-shrink-0 mt-1" />
                        <span className="text-lg">{item.location}</span>
                      </div>
                      
                      <p className="text-purple-500 text-lg italic mt-4">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                </div>

                {/* Timeline dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                    className={`w-8 h-8 bg-gradient-to-br ${item.color} rounded-full border-4 border-white shadow-xl`}
                  ></motion.div>
                </div>

                {/* Spacer for alignment */}
                <div className="hidden md:block md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Decorative flower image */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-24 text-center"
        >
          <div className="relative inline-block">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-pink-400 via-purple-400 to-fuchsia-400 rounded-full blur-3xl opacity-30"
            ></motion.div>
            <img 
              src="https://images.unsplash.com/photo-1740475939256-5ea49dada02a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGZsb3dlcnMlMjB0cm9waWNhbCUyMHZpYnJhbnR8ZW58MXx8fHwxNzcyNDU1ODU0fDA&ixlib=rb-4.1.0&q=80&w=1080" 
              alt="Fleurs colorées" 
              className="relative w-80 h-80 object-cover rounded-full border-8 border-white shadow-2xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
