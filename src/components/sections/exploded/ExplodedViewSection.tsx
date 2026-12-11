import { useState, useRef, useEffect, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { motion, useReducedMotion } from "motion/react";
import MarinePumpModel from "@/components/models/MarinePumpModel";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import { Layers, SlidersHorizontal } from "lucide-react";

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

export default function ExplodedViewSection() {
  const reduce = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollExplode, setScrollExplode] = useState(0);
  const [mode, setMode] = useState<"scroll" | "assembled" | "exploded">("scroll");
  const [hoveredPart, setHoveredPart] = useState<string | null>(null);
  const [webglSupported, setWebglSupported] = useState(true);

  // Detect WebGL support
  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  // Track scroll position inside section
  useEffect(() => {
    if (mode !== "scroll") return;

    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      const totalDist = rect.height + windowHeight;
      const currentPos = windowHeight - rect.top;
      const rawProgress = Math.max(0, Math.min(1, currentPos / totalDist));
      
      const explodeProgress = Math.max(0, Math.min(1, (rawProgress - 0.2) / 0.6));
      setScrollExplode(explodeProgress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mode]);

  const currentExplode = mode === "assembled" ? 0 : mode === "exploded" ? 1 : scrollExplode;

  const partsList = [
    { name: "Volute Casing", code: "Blue-Grey Cast Iron" },
    { name: "Centrifugal Impeller", code: "Marine Bronze Vanes" },
    { name: "Mechanical Shaft Seal", code: "Ceramic / Carbon Seal Ring" },
    { name: "Drive Shaft & Coupling", code: "Polished Stainless Steel" },
    { name: "Ribbed Electric Motor", code: "Heavy-Duty Marine Motor" },
  ];

  return (
    <section
      id="exploded-view"
      ref={sectionRef}
      className="relative z-[1] w-full bg-background text-foreground py-[var(--section-space)] border-b border-border/40 overflow-hidden"
    >
      <div className="mx-auto w-[var(--container)] relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-[clamp(2rem,4vw,3.5rem)]">
          <div className="flex flex-col items-start">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EXPO_OUT }}
              className="mb-[clamp(0.5rem,1vw,0.875rem)] flex items-center gap-[0.625rem]"
            >
              <Layers className="w-4 h-4 text-[#FF6A13]" />
              <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-[#FF6A13]">
                Interactive Assembly
              </p>
            </motion.div>

            <TerminalTitleSweep
              text="Component Assembly & Exploded View"
              className="text-[length:var(--text-h1)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] uppercase leading-none tracking-tight text-white max-w-[20em]"
            />
            
            <p className="mt-[clamp(0.75rem,1.6vw,1.25rem)] text-[length:var(--text-body)] text-muted-foreground max-w-2xl font-sans leading-relaxed">
              Scroll down to inspect internal seawater pump components or toggle view modes below.
            </p>
          </div>

          {/* Toggle Controls: [Assembled] [Exploded] [Scroll Sync] */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EXPO_OUT, delay: 0.15 }}
            className="flex items-center gap-2 bg-card p-1.5 rounded-[var(--radius)] border border-border/60 shrink-0"
          >
            <button
              onClick={() => setMode("assembled")}
              className={`px-4 py-2 text-xs font-mono tracking-wider rounded uppercase transition-colors ${
                mode === "assembled"
                  ? "bg-[#FF6A13] text-white font-semibold"
                  : "text-muted-foreground hover:text-white"
              }`}
            >
              Assembled
            </button>
            <button
              onClick={() => setMode("exploded")}
              className={`px-4 py-2 text-xs font-mono tracking-wider rounded uppercase transition-colors ${
                mode === "exploded"
                  ? "bg-[#FF6A13] text-white font-semibold"
                  : "text-muted-foreground hover:text-white"
              }`}
            >
              Exploded
            </button>
            <button
              onClick={() => setMode("scroll")}
              className={`px-3 py-2 text-xs font-mono tracking-wider rounded uppercase transition-colors flex items-center gap-1.5 ${
                mode === "scroll"
                  ? "bg-muted text-[#FF6A13] border border-[#FF6A13]/40"
                  : "text-muted-foreground hover:text-white"
              }`}
              title="Sync explosion progress with page scroll"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" /> Scroll Sync
            </button>
          </motion.div>
        </div>

        {/* 3D Exploded Stage Container */}
        <div className="relative w-full h-[420px] sm:h-[520px] lg:h-[600px] rounded-[var(--radius-card)] bg-card border border-border/60 shadow-2xl overflow-hidden">
          
          {webglSupported ? (
            <Canvas
              camera={{ position: [0, 0.4, 7.5], fov: 34 }}
              gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
              style={{ position: "absolute", inset: 0 }}
            >
              <ambientLight intensity={0.7} />
              <directionalLight position={[6, 4, 5]} intensity={2.2} color="#ffffff" castShadow />
              <directionalLight position={[-6, 2, -3]} intensity={1.2} color="#60a5fa" />
              <spotLight position={[0, 8, 2]} intensity={1.8} angle={0.5} penumbra={0.8} />

              <Suspense fallback={null}>
                <group position={[0, 0, 0]} scale={0.92}>
                  <MarinePumpModel explode={currentExplode} onHoverPart={setHoveredPart} />
                </group>
                <ContactShadows position={[0, -1.5, 0]} opacity={0.6} scale={12} blur={2.5} far={4} color="#020617" />
              </Suspense>
            </Canvas>
          ) : (
            /* Fallback SVG / Image for non-WebGL devices */
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-card">
              <div className="max-w-md p-6 bg-background border border-border rounded-[var(--radius-card)] text-left">
                <span className="text-xs font-mono text-[#FF6A13] uppercase block mb-1">2D Diagram Fallback</span>
                <h3 className="text-lg font-semibold text-white mb-2 [font-family:var(--font-heading)]">Marine Centrifugal Pump Assembly</h3>
                <p className="text-xs text-muted-foreground mb-4">
                  {currentExplode > 0.5 ? "Exploded view showing casing, impeller, mechanical seal, drive shaft and electric motor." : "Fully assembled marine seawater pump with blue-grey cast iron casing."}
                </p>
                <div className="space-y-2 text-xs font-mono text-foreground">
                  <div className="p-2 bg-card rounded flex justify-between border border-border/40"><span>1. Volute Casing</span><span>Cast Iron</span></div>
                  <div className="p-2 bg-card rounded flex justify-between border border-border/40"><span>2. Impeller</span><span>Bronze</span></div>
                  <div className="p-2 bg-card rounded flex justify-between border border-border/40"><span>3. Mechanical Seal</span><span>Carbon / Ceramic</span></div>
                  <div className="p-2 bg-card rounded flex justify-between border border-border/40"><span>4. Drive Shaft</span><span>Stainless Steel</span></div>
                  <div className="p-2 bg-card rounded flex justify-between border border-border/40"><span>5. Electric Motor</span><span>3-Phase Marine</span></div>
                </div>
              </div>
            </div>
          )}

          {/* Thin Leader Lines Overlay & Part Labels */}
          <div
            className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
              currentExplode > 0.35 ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="hidden md:block w-full h-full relative">
              <div className="absolute left-[8%] top-[24%] flex flex-col items-start gap-1">
                <span className="px-2.5 py-1 text-xs font-mono font-semibold text-white bg-background/90 border border-[#FF6A13]/50 rounded shadow-lg backdrop-blur-md">
                  Volute Casing
                </span>
                <span className="text-[10px] font-mono text-muted-foreground">Cast Iron Body</span>
                <div className="w-16 h-[1px] bg-[#FF6A13]/60 transform rotate-12 origin-left mt-1" />
              </div>

              <div className="absolute left-[24%] bottom-[18%] flex flex-col items-start gap-1">
                <div className="w-12 h-[1px] bg-[#FF6A13]/60 transform -rotate-12 origin-left mb-1" />
                <span className="px-2.5 py-1 text-xs font-mono font-semibold text-white bg-background/90 border border-[#FF6A13]/50 rounded shadow-lg backdrop-blur-md">
                  Centrifugal Impeller
                </span>
                <span className="text-[10px] font-mono text-muted-foreground">Bronze Vanes</span>
              </div>

              <div className="absolute left-[42%] top-[20%] flex flex-col items-center gap-1">
                <span className="px-2.5 py-1 text-xs font-mono font-semibold text-white bg-background/90 border border-[#FF6A13]/50 rounded shadow-lg backdrop-blur-md">
                  Mechanical Seal
                </span>
                <span className="text-[10px] font-mono text-muted-foreground">Shaft Sealing Kit</span>
                <div className="w-1 h-8 bg-[#FF6A13]/60 mt-1" />
              </div>

              <div className="absolute right-[28%] bottom-[18%] flex flex-col items-end gap-1">
                <div className="w-12 h-[1px] bg-[#FF6A13]/60 transform rotate-12 origin-right mb-1" />
                <span className="px-2.5 py-1 text-xs font-mono font-semibold text-white bg-background/90 border border-[#FF6A13]/50 rounded shadow-lg backdrop-blur-md">
                  Drive Shaft &amp; Coupling
                </span>
                <span className="text-[10px] font-mono text-muted-foreground">Stainless Steel</span>
              </div>

              <div className="absolute right-[6%] top-[24%] flex flex-col items-end gap-1">
                <span className="px-2.5 py-1 text-xs font-mono font-semibold text-white bg-background/90 border border-[#FF6A13]/50 rounded shadow-lg backdrop-blur-md">
                  Ribbed Electric Motor
                </span>
                <span className="text-[10px] font-mono text-muted-foreground">Cooling Fins &amp; Box</span>
                <div className="w-16 h-[1px] bg-[#FF6A13]/60 transform -rotate-12 origin-right mt-1" />
              </div>
            </div>
          </div>

          {/* Hovered Part Floating Indicator */}
          {hoveredPart && (
            <div className="absolute top-4 left-4 pointer-events-none bg-[#FF6A13] text-white px-3 py-1 rounded text-xs font-mono font-semibold shadow-lg uppercase">
              {hoveredPart}
            </div>
          )}

          {/* Exploded Progress Bar at Bottom */}
          <div className="absolute bottom-0 inset-x-0 h-1 bg-border/40">
            <div
              className="h-full bg-[#FF6A13] transition-all duration-300"
              style={{ width: `${Math.round(currentExplode * 100)}%` }}
            />
          </div>
        </div>

        {/* Part Legend Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-[var(--gap)] mt-6">
          {partsList.map((part, i) => (
            <motion.div
              key={part.name}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="p-4 bg-card border border-border/60 rounded-[var(--radius-card)] text-left hover:border-[#FF6A13]/50 transition-colors"
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-5 h-5 rounded-full bg-[#FF6A13]/20 border border-[#FF6A13] text-[10px] font-mono text-[#FF6A13] flex items-center justify-center font-bold">
                  {i + 1}
                </span>
                <h4 className="text-xs font-mono font-semibold text-white truncate">{part.name}</h4>
              </div>
              <p className="text-[11px] text-muted-foreground font-sans truncate">{part.code}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
