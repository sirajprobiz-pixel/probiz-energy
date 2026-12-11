import { motion } from "framer-motion";
import { PerspectiveStage } from "@/components/ui/animated-3d-perspective-hero-with-floating-glass-layers";
import { Link } from "react-router-dom";
import { Zap, Fuel, Snowflake, Droplets, Flame, Map } from "lucide-react";
import { AnimatedText } from "./AnimatedText";
import dashboardImg from "@/assets/probizenergyhero-1200.webp";
import dashboardSmall from "@/assets/probizenergyhero-640.webp";
import dashboardLarge from "@/assets/probizenergyhero-2000.webp";
import brandLogo from "@/assets/logo.png";

const UTILITIES = [
  { icon: Zap, label: "Energy EB" },
  { icon: Fuel, label: "Energy DG" },
  { icon: Snowflake, label: "HVAC" },
  { icon: Droplets, label: "Water" },
  { icon: Flame, label: "Gas" },
];

export const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-visible pt-36 pb-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_25%,hsl(var(--primary)/0.12),transparent_65%)]"
      />
      <div className="absolute inset-0 bg-grid opacity-60" />

      <div className="container relative z-10 flex flex-col items-center">
        {/* TOP — copy */}
        <motion.div
          className="flex flex-col items-center text-center max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium"
          >
            <img src={brandLogo} alt="" className="h-4 w-4 object-contain" />
            <span className="text-muted-foreground">Next-gen energy intelligence platform</span>
          </motion.div>

          <div className="flex flex-col items-center">
            <AnimatedText
              as="h1"
              text="Effortless energy"
              className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-[6rem]"
              delay={0.25}
            />
            <AnimatedText
              as="h1"
              text="monitoring & automated billing."
              className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-blue-1 sm:text-6xl md:text-7xl lg:text-[6rem] mt-2 lg:mt-4"
              delay={0.4}
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-8 max-w-3xl text-sm text-muted-foreground text-balance sm:text-base md:text-lg lg:text-xl"
          >
            Probiz Energy unifies <span className="font-semibold text-foreground">EB, DG, HVAC, Water and Gas</span> into one
            live platform — with automated tenant billing and an interactive <span className="font-semibold text-foreground">3D building map</span> for
            real-estate developers and enterprises.
          </motion.p>

          {/* Utility chips */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-8 flex flex-wrap justify-center gap-2"
          >
            {UTILITIES.map((u, i) => {
              const Icon = u.icon;
              return (
                <motion.span
                  key={u.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0 + i * 0.05, duration: 0.4 }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur sm:px-4 sm:py-2 sm:text-sm"
                >
                  <Icon size={14} className="text-blue-1" /> {u.label}
                </motion.span>
              );
            })}
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 + UTILITIES.length * 0.05, duration: 0.4 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-blue-1 sm:px-4 sm:py-2 sm:text-sm"
            >
              <Map size={14} /> 3D Building Map
            </motion.span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="mt-10 flex flex-wrap justify-center items-center gap-4"
          >
            <Link
              to="/book-demo"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-primary px-8 py-4 font-medium text-primary-foreground transition-all hover:shadow-[0_10px_30px_-10px_hsl(var(--primary)/0.6)]"
            >
              <span className="relative">Book a Demo</span>
              <span className="relative transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <a
              href="#dashboard"
              className="group inline-flex items-center gap-2 rounded-full glass px-8 py-4 font-medium text-foreground transition-all hover:bg-foreground/5"
            >
              Explore Platform
              <span className="transition-transform group-hover:translate-y-0.5">↓</span>
            </a>
          </motion.div>
        </motion.div>

        <PerspectiveStage
          className="mt-16 max-w-[1200px] z-20 sm:mt-20 sm:mb-8"
          mainStageContent={
            <img
              src={dashboardImg}
              srcSet={`${dashboardSmall} 640w, ${dashboardImg} 1200w, ${dashboardLarge} 2000w`}
              alt="Probiz Energy connects building utilities, smart meters and IoT gateways to one cloud platform"
              width={3151}
              height={1783}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="block h-auto w-full rounded-xl sm:rounded-[1.4rem]"
            />
          }
          leftFloatingWidget={
            <div className="rounded-2xl border border-primary/20 bg-card/95 p-5 shadow-xl">
              <div className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Live Consumption</div>
              <div className="font-display text-3xl font-bold text-foreground">847 kWh</div>
              <div className="mt-2 inline-flex rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">↓ 18% this week</div>
            </div>
          }
          rightFloatingWidget={
            <div className="rounded-2xl border border-primary/20 bg-card/95 p-5 shadow-xl">
              <div className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Tenants Billed</div>
              <div className="font-display text-3xl font-bold text-primary">2,341</div>
              <div className="mt-2 inline-flex rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">100% automated</div>
            </div>
          }
        />
      </div>
    </section>
  );
};
