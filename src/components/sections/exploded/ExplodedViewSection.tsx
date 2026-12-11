import { useState, useRef, useEffect, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { motion, useReducedMotion } from "motion/react";
import MarinePumpModel from "@/components/models/MarinePumpModel";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import { Layers } from "lucide-react";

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
              Inspect internal seawater pump components with interactive controls or scroll assembly.
            </p>
          </div>

          {/* Toggle Controls: ONLY [Assembled] and [Exploded] buttons */}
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
                currentExplode < 0.5
                  ? "bg-[#FF6A13] text-white font-semibold"
                  : "text-muted-foreground hover:text-white"
              }`}
            >
              Assembled
            </button>
            <button
              onClick={() => setMode("exploded")}
              className={`px-4 py-2 text-xs font-mono tracking-wider rounded uppercase transition-colors ${
                currentExplode >= 0.5
                  ? "bg-[#FF6A13] text-white font-semibold"
                  : "text-muted-foreground hover:text-white"
              }`}
            >
              Exploded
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
              <ambientLight intensity={0.85} />
              <directionalLight position={[8, 3, 5]} intensity={3.2} color="#ffffff" castShadow />
              <directionalLight position={[-7, 4, -5]} intensity={2.2} color="#93c5fd" />
              <spotLight position={[1, 8, 3]} intensity={2.0} angle={0.6} penumbra={0.7} />
              <pointLight position={[-2, -2, 4]} intensity={0.8} color="#cbd5e1" />

              <Suspense fallback={null}>
                <group position={[0, 0, 0]} scale={0.92}>
                  <MarinePumpModel explode={currentExplode} onHoverPart={setHoveredPart} />
                </group>
                <ContactShadows position={[0, -1.5, 0]} opacity={0.65} scale={12} blur={2.5} far={4} color="#020617" />
              </Suspense>
            </Canvas>
          ) : (
            /* Fallback 2D Diagram for non-WebGL devices */
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-card">
              <div className="max-w-md p-6 bg-background border border-border rounded-[var(--radius-card)] text-left">
                <span className="text-xs font-mono text-[#FF6A13] uppercase block mb-1">2D Diagram Fallback</span>
                <h3 className="text-lg font-semibold text-white mb-2 [font-family:var(--font-heading)]">Marine Centrifugal Pump Assembly</h3>
                <p className="text-xs text-muted-foreground mb-4">
                  {currentExplode > 0.5 ? "Exploded view showing casing, impeller, mechanical seal, shaft and electric motor." : "Fully assembled marine seawater pump with blue-grey cast iron casing."}
                </p>
                <div className="space-y-2 text-xs font-mono text-foreground">
                  <div className="p-2 bg-card rounded flex justify-between border border-border/40"><span>Volute Casing</span></div>
                  <div className="p-2 bg-card rounded flex justify-between border border-border/40"><span>Impeller</span></div>
                  <div className="p-2 bg-card rounded flex justify-between border border-border/40"><span>Mechanical Seal</span></div>
                  <div className="p-2 bg-card rounded flex justify-between border border-border/40"><span>Shaft</span></div>
                  <div className="p-2 bg-card rounded flex justify-between border border-border/40"><span>Electric Motor</span></div>
                </div>
              </div>
            </div>
          )}

          {/* Thin Leader Lines Overlay & ONLY Part Labels (No material sub-labels) */}
          <div
            className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
              currentExplode > 0.35 ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="w-full h-full relative">
              {/* Volute Casing */}
              <div className="absolute left-[6%] top-[22%] sm:left-[8%] flex flex-col items-start">
                <span className="px-2.5 py-1 text-xs font-mono font-semibold text-white bg-background/90 border border-[#FF6A13]/50 rounded shadow-lg backdrop-blur-md">
                  Volute Casing
                </span>
                <div className="w-16 h-[1px] bg-[#FF6A13]/60 transform rotate-12 origin-left mt-1.5" />
              </div>

              {/* Impeller */}
              <div className="absolute left-[22%] bottom-[20%] sm:left-[24%] flex flex-col items-start">
                <div className="w-12 h-[1px] bg-[#FF6A13]/60 transform -rotate-12 origin-left mb-1.5" />
                <span className="px-2.5 py-1 text-xs font-mono font-semibold text-white bg-background/90 border border-[#FF6A13]/50 rounded shadow-lg backdrop-blur-md">
                  Impeller
                </span>
              </div>

              {/* Mechanical Seal */}
              <div className="absolute left-[40%] top-[18%] sm:left-[42%] flex flex-col items-center">
                <span className="px-2.5 py-1 text-xs font-mono font-semibold text-white bg-background/90 border border-[#FF6A13]/50 rounded shadow-lg backdrop-blur-md">
                  Mechanical Seal
                </span>
                <div className="w-1 h-8 bg-[#FF6A13]/60 mt-1.5" />
              </div>

              {/* Shaft */}
              <div className="absolute right-[26%] bottom-[20%] sm:right-[28%] flex flex-col items-end">
                <div className="w-12 h-[1px] bg-[#FF6A13]/60 transform rotate-12 origin-right mb-1.5" />
                <span className="px-2.5 py-1 text-xs font-mono font-semibold text-white bg-background/90 border border-[#FF6A13]/50 rounded shadow-lg backdrop-blur-md">
                  Shaft
                </span>
              </div>

              {/* Electric Motor */}
              <div className="absolute right-[4%] top-[22%] sm:right-[6%] flex flex-col items-end">
                <span className="px-2.5 py-1 text-xs font-mono font-semibold text-white bg-background/90 border border-[#FF6A13]/50 rounded shadow-lg backdrop-blur-md">
                  Electric Motor
                </span>
                <div className="w-16 h-[1px] bg-[#FF6A13]/60 transform -rotate-12 origin-right mt-1.5" />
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

      </div>
    </section>
  );
}
