import { motion } from "motion/react";

/* ═══════════════════════════════════════════════════
   Decorative SVG ornaments for the wedding site
   ═══════════════════════════════════════════════════ */

/** Elegant floral swirl divider */
export function FloralDivider({ className = "", color = "#4a6fa5" }: { className?: string; color?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", maxWidth: 320, height: "auto" }}
    >
      <path
        d="M200 20 C180 5, 140 0, 100 10 C70 18, 50 10, 30 15 C15 18, 5 15, 0 20"
        stroke={color}
        strokeWidth="1"
        fill="none"
        opacity="0.5"
      />
      <path
        d="M200 20 C220 5, 260 0, 300 10 C330 18, 350 10, 370 15 C385 18, 395 15, 400 20"
        stroke={color}
        strokeWidth="1"
        fill="none"
        opacity="0.5"
      />
      <path
        d="M200 20 C180 35, 140 40, 100 30 C70 22, 50 30, 30 25 C15 22, 5 25, 0 20"
        stroke={color}
        strokeWidth="1"
        fill="none"
        opacity="0.3"
      />
      <path
        d="M200 20 C220 35, 260 40, 300 30 C330 22, 350 30, 370 25 C385 22, 395 25, 400 20"
        stroke={color}
        strokeWidth="1"
        fill="none"
        opacity="0.3"
      />
      {/* Center diamond */}
      <path d="M196 20 L200 16 L204 20 L200 24 Z" fill={color} opacity="0.6" />
    </svg>
  );
}

/** Elegant corner ornament (rotate for different corners) */
export function CornerOrnament({ className = "", color = "#4a6fa5" }: { className?: string; color?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: 80, height: 80 }}
    >
      <path
        d="M5 5 C5 5, 5 40, 5 60 C5 70, 10 75, 20 75 L60 75"
        stroke={color}
        strokeWidth="1"
        fill="none"
        opacity="0.4"
      />
      <path
        d="M10 5 C10 5, 10 35, 10 55 C10 63, 14 67, 22 67 L60 67"
        stroke={color}
        strokeWidth="1"
        fill="none"
        opacity="0.25"
      />
      {/* Small leaf */}
      <path
        d="M5 35 C10 30, 18 32, 15 40 C12 38, 8 38, 5 35Z"
        fill={color}
        opacity="0.2"
      />
      <path
        d="M35 75 C30 70, 32 62, 40 65 C38 68, 38 72, 35 75Z"
        fill={color}
        opacity="0.2"
      />
    </svg>
  );
}

/** Wavy section separator */
export function WaveSeparator({ flip = false, color = "#f7f9fc" }: { flip?: boolean; color?: string }) {
  return (
    <div className={`w-full overflow-hidden leading-[0] ${flip ? "rotate-180" : ""}`} style={{ marginTop: -1 }}>
      <svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="w-full h-[40px] md:h-[60px]"
      >
        <path
          d="M0,30 C240,55 480,5 720,30 C960,55 1200,5 1440,30 L1440,60 L0,60 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}

/** Floating sparkle particles (decorative background) */
export function FloatingParticles({ count = 12, color = "#4a6fa5" }: { count?: number; color?: string }) {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${(i * 17 + 5) % 100}%`,
    top: `${(i * 23 + 10) % 100}%`,
    size: 2 + (i % 3),
    delay: i * 0.4,
    duration: 3 + (i % 3),
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            backgroundColor: color,
            opacity: 0,
          }}
          animate={{
            opacity: [0, 0.3, 0],
            scale: [0.5, 1, 0.5],
            y: [0, -20, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

/** Ornamental quote marks for text blocks */
export function OrnamentalQuote({ className = "", color = "#4a6fa5" }: { className?: string; color?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 30"
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: 40, height: 30 }}
      opacity={0.15}
    >
      <path d="M0 20 C0 10, 5 5, 15 5 L15 10 C10 10, 8 12, 8 16 L15 16 L15 30 L0 30 Z" />
      <path d="M20 20 C20 10, 25 5, 35 5 L35 10 C30 10, 28 12, 28 16 L35 16 L35 30 L20 30 Z" />
    </svg>
  );
}

/** Horizontal line with diamond */
export function DiamondLine({ className = "", color = "#4a6fa5" }: { className?: string; color?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <div className="flex-1 max-w-24 h-px" style={{ background: `linear-gradient(to right, transparent, ${color}40)` }} />
      <svg width="8" height="8" viewBox="0 0 8 8" fill={color} opacity={0.5}>
        <path d="M4 0 L8 4 L4 8 L0 4 Z" />
      </svg>
      <div className="w-12 h-px" style={{ backgroundColor: `${color}30` }} />
      <svg width="6" height="6" viewBox="0 0 6 6" fill={color} opacity={0.3}>
        <circle cx="3" cy="3" r="3" />
      </svg>
      <div className="w-12 h-px" style={{ backgroundColor: `${color}30` }} />
      <svg width="8" height="8" viewBox="0 0 8 8" fill={color} opacity={0.5}>
        <path d="M4 0 L8 4 L4 8 L0 4 Z" />
      </svg>
      <div className="flex-1 max-w-24 h-px" style={{ background: `linear-gradient(to left, transparent, ${color}40)` }} />
    </div>
  );
}

/** Large monogram watermark B&L */
export function MonogramWatermark({ className = "", color = "#4a6fa5" }: { className?: string; color?: string }) {
  return (
    <div className={`pointer-events-none select-none ${className}`}>
      <span
        style={{
          fontFamily: "'Great Vibes', cursive",
          fontSize: "12rem",
          color,
          opacity: 0.04,
          lineHeight: 1,
        }}
      >
        B&L
      </span>
    </div>
  );
}

/** Animated interlocked wedding rings */
export function WeddingRings({ className = "", color = "#4a6fa5" }: { className?: string; color?: string }) {
  return (
    <motion.svg
      className={className}
      viewBox="0 0 80 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: 80, height: 40 }}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <circle cx="28" cy="20" r="14" stroke={color} strokeWidth="1.5" opacity={0.35} />
      <circle cx="52" cy="20" r="14" stroke={color} strokeWidth="1.5" opacity={0.35} />
      {/* Tiny diamond at intersection */}
      <path d="M38 20 L40 17 L42 20 L40 23 Z" fill={color} opacity={0.4} />
    </motion.svg>
  );
}

/** Decorative leaf vine border (horizontal) */
export function LeafVine({ className = "", color = "#4a6fa5", flip = false }: { className?: string; color?: string; flip?: boolean }) {
  return (
    <svg
      className={`${className} ${flip ? "-scale-x-100" : ""}`}
      viewBox="0 0 200 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", maxWidth: 200, height: "auto" }}
    >
      {/* Main vine stem */}
      <path
        d="M0 15 C30 15, 40 8, 60 12 C80 16, 90 8, 110 12 C130 16, 140 8, 160 12 C175 15, 185 15, 200 15"
        stroke={color}
        strokeWidth="0.8"
        opacity="0.3"
      />
      {/* Leaves */}
      <path d="M40 12 C45 5, 55 5, 50 12 C47 10, 43 10, 40 12Z" fill={color} opacity="0.15" />
      <path d="M45 12 C48 18, 56 19, 55 12 C52 14, 48 14, 45 12Z" fill={color} opacity="0.12" />
      <path d="M90 10 C95 3, 105 3, 100 10 C97 8, 93 8, 90 10Z" fill={color} opacity="0.15" />
      <path d="M95 12 C98 18, 106 19, 105 12 C102 14, 98 14, 95 12Z" fill={color} opacity="0.12" />
      <path d="M140 11 C145 4, 155 4, 150 11 C147 9, 143 9, 140 11Z" fill={color} opacity="0.15" />
      <path d="M145 13 C148 19, 156 20, 155 13 C152 15, 148 15, 145 13Z" fill={color} opacity="0.12" />
      {/* Small berries */}
      <circle cx="70" cy="10" r="2" fill={color} opacity="0.12" />
      <circle cx="120" cy="14" r="2" fill={color} opacity="0.12" />
      <circle cx="170" cy="11" r="2" fill={color} opacity="0.12" />
    </svg>
  );
}

/** Animated heart pulse */
export function PulsingHeart({ className = "", color = "#4a6fa5" }: { className?: string; color?: string }) {
  return (
    <motion.svg
      className={className}
      viewBox="0 0 24 24"
      fill={color}
      style={{ width: 20, height: 20 }}
      animate={{ scale: [1, 1.15, 1] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </motion.svg>
  );
}

/** Decorative frame for cards / sections */
export function DecorativeFrame({ children, className = "", color = "#4a6fa5" }: { children: React.ReactNode; className?: string; color?: string }) {
  return (
    <div className={`relative ${className}`}>
      {/* Top-left corner */}
      <div className="absolute -top-2 -left-2 w-8 h-8">
        <div className="absolute top-0 left-0 w-full h-px" style={{ backgroundColor: `${color}30` }} />
        <div className="absolute top-0 left-0 h-full w-px" style={{ backgroundColor: `${color}30` }} />
        <svg className="absolute top-0 left-0" width="6" height="6" viewBox="0 0 6 6" fill={color} opacity={0.4}><circle cx="3" cy="3" r="2" /></svg>
      </div>
      {/* Top-right corner */}
      <div className="absolute -top-2 -right-2 w-8 h-8">
        <div className="absolute top-0 right-0 w-full h-px" style={{ backgroundColor: `${color}30` }} />
        <div className="absolute top-0 right-0 h-full w-px" style={{ backgroundColor: `${color}30` }} />
        <svg className="absolute top-0 right-0" width="6" height="6" viewBox="0 0 6 6" fill={color} opacity={0.4}><circle cx="3" cy="3" r="2" /></svg>
      </div>
      {/* Bottom-left corner */}
      <div className="absolute -bottom-2 -left-2 w-8 h-8">
        <div className="absolute bottom-0 left-0 w-full h-px" style={{ backgroundColor: `${color}30` }} />
        <div className="absolute bottom-0 left-0 h-full w-px" style={{ backgroundColor: `${color}30` }} />
        <svg className="absolute bottom-0 left-0" width="6" height="6" viewBox="0 0 6 6" fill={color} opacity={0.4}><circle cx="3" cy="3" r="2" /></svg>
      </div>
      {/* Bottom-right corner */}
      <div className="absolute -bottom-2 -right-2 w-8 h-8">
        <div className="absolute bottom-0 right-0 w-full h-px" style={{ backgroundColor: `${color}30` }} />
        <div className="absolute bottom-0 right-0 h-full w-px" style={{ backgroundColor: `${color}30` }} />
        <svg className="absolute bottom-0 right-0" width="6" height="6" viewBox="0 0 6 6" fill={color} opacity={0.4}><circle cx="3" cy="3" r="2" /></svg>
      </div>
      {children}
    </div>
  );
}
