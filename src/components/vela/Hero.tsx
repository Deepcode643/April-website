
import { motion } from "framer-motion";

const HEADING = ["APRIL RHAIN.", "TIMELESS STYLE."];

export const Hero = () => {
  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden">
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-5">
        <div className="relative col-span-1 h-[55vh] overflow-hidden md:col-span-3 md:h-full">
          <img
            src={`${import.meta.env.BASE_URL}image/ap-hero-image.png`}
            alt="April Rhain vintage fashion collection"
            className="h-full w-full origin-center object-cover animate-ken-burns"
          />
        </div>

        <div className="relative col-span-1 flex flex-col justify-center bg-vela-charcoal px-6 py-16 md:col-span-2 md:px-12 lg:px-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.7 }}
            className="mb-5 text-[10px] uppercase tracking-vela text-vela-terracotta md:text-xs"
          >
            New Collection
          </motion.p>

          <h1 className="font-display text-4xl font-light italic leading-[1.05] text-vela-cream sm:text-5xl md:text-5xl lg:text-6xl">
            {HEADING.map((line, lineIndex) => (
              <span key={lineIndex} className="block whitespace-nowrap">
                {line.split("").map((ch, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 1.7 + lineIndex * 0.5 + i * 0.04,
                      ease: [0.7, 0, 0.3, 1],
                    }}
                    className="inline-block"
                  >
                    {ch === " " ? "\u00A0" : ch}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.4, duration: 0.7 }}
            className="mt-8 max-w-md text-sm leading-relaxed text-vela-cream/70 md:text-base"
          >
            April Rhain is a vintage designer and collector, bringing the
            beauty of 18th and 19th century clothing to life through timeless
            fashion.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.6, duration: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#collections"
              className="bg-vela-terracotta px-8 py-4 text-xs uppercase tracking-wider-2 text-vela-cream transition hover:bg-vela-cream hover:text-vela-charcoal"
            >
              Explore Collection
            </a>
            <a
              href="#about"
              className="border border-vela-cream/60 px-8 py-4 text-xs uppercase tracking-wider-2 text-vela-cream transition hover:border-vela-terracotta hover:text-vela-terracotta"
            >
              Our Story
            </a>
          </motion.div>
        </div>
      </div>

      {/* Marquee */}
      <div className="absolute inset-x-0 bottom-0 overflow-hidden bg-vela-terracotta py-3">
        <div className="flex w-max animate-marquee whitespace-nowrap text-xs uppercase tracking-wider-2 text-vela-cream">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex">
              {[
                "Discover April Rhain",
                "Vintage fashion, timeless stories",
                "Curated vintage clothing",
                "Wear the Story",
              ].map((t, i) => (
                <span key={i} className="mx-8 flex items-center gap-8">
                  {t} <span className="text-vela-cream/60">•</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
