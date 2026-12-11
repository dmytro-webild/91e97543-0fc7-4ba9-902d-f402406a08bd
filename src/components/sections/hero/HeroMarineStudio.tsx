import { Suspense, useState, useRef, useCallback } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { motion, useReducedMotion } from "motion/react";
import MarinePumpModel from "@/components/models/MarinePumpModel";
import { MoveHorizontal } from "lucide-react";

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

export default function HeroMarineStudio() {
  const reduce = Boolean(useReducedMotion());
  const [rotationY, setRotationY] = useState(-0.4);
  const [rotationX, setRotationX] = useState(0.15);
  const isDragging = useRef(false);
  const lastMousePos = useRef({ x: 0, y: 0 });

  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    lastMousePos.current = { x: e.clientX, y: e.clientY };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    const deltaX = e.clientX - lastMousePos.current.x;
    const deltaY = e.clientY - lastMousePos.current.y;
    lastMousePos.current = { x: e.clientX, y: e.clientY };

    setRotationY((prev) => prev + deltaX * 0.01);
    setRotationX((prev) => Math.max(-0.5, Math.min(0.8, prev + deltaY * 0.01)));
  };

  const handlePointerUp = useCallback((e: React.PointerEvent) => {
    isDragging.current = false;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  }, []);

  return (
    <section className="relative z-[1] w-full bg-background text-foreground py-[var(--section-space)] border-b border-border/40 overflow-hidden">
      {/* Studio Radial Lighting Effect */}
      <div className="absolute inset-0 bg-radial from-slate-800/30 via-transparent to-transparent pointer-events-none" />

      <div className="mx-auto w-[var(--container)] relative z-10">
        <div className="flex flex-col lg:grid lg:grid-cols-12 items-center gap-[var(--gap)] lg:gap-10">
          
          {/* LEFT SIDE COPY (Order 1 on mobile) */}
          <div className="order-1 lg:col-span-5 flex flex-col justify-center items-start text-left w-full">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EXPO_OUT }}
              className="mb-[clamp(0.75rem,1.4vw,1.25rem)] flex items-center gap-[0.625rem]"
            >
              <div aria-hidden="true" className="size-[0.5rem] shrink-0 bg-[#FF6A13] rounded-full" />
              <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-[#FF6A13]">
                JIN MARINE SYSTEMS
              </p>
            </motion.div>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EXPO_OUT, delay: 0.1 }}
              className="text-[length:var(--text-display)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] uppercase leading-[0.98] tracking-tight text-white max-w-[14em]"
            >
              Marine Parts &amp; Offshore Equipment
            </motion.h1>

            <motion.p
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.25 }}
              className="mt-[clamp(1rem,2vw,1.75rem)] text-[length:var(--text-body-lg)] text-muted-foreground max-w-[32rem] leading-relaxed font-sans"
            >
              Pumps, valves and replacement components for vessels and offshore facilities.
            </motion.p>

            {/* Desktop Action Buttons */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EXPO_OUT, delay: 0.35 }}
              className="hidden lg:flex flex-wrap items-center gap-4 mt-[clamp(1.5rem,3vw,2.25rem)]"
            >
              <a
                href="#products"
                className="btn-primary min-h-[3.25rem] px-[clamp(1.5rem,3vw,2.5rem)] text-xs font-mono tracking-wider bg-[#FF6A13] hover:bg-[#e0590a] text-white shadow-lg"
              >
                <p className="btn-label">Explore Parts</p>
              </a>
              <a
                href="#contact"
                className="btn-primary min-h-[3.25rem] px-[clamp(1.5rem,3vw,2.5rem)] text-xs font-mono tracking-wider bg-[#FF6A13] hover:bg-[#e0590a] text-white shadow-lg"
              >
                <p className="btn-label">Request a Quote</p>
              </a>
            </motion.div>
          </div>

          {/* 3D MARINE CENTRIFUGAL PUMP STAGE (Order 2 on mobile & desktop col-span-7) */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: EXPO_OUT, delay: 0.2 }}
            className="order-2 lg:col-span-7 w-full flex flex-col items-center"
          >
            <div
              className="relative w-full h-[360px] sm:h-[460px] lg:h-[540px] rounded-[var(--radius-card)] bg-card border border-border/60 shadow-2xl overflow-hidden cursor-grab active:cursor-grabbing touch-none select-none"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              {/* Studio Lights & 3D Canvas */}
              <Canvas
                camera={{ position: [0, 0.5, 6], fov: 36 }}
                gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
                style={{ position: "absolute", inset: 0 }}
              >
                <ambientLight intensity={0.85} />
                {/* Stronger side key light */}
                <directionalLight position={[8, 3, 5]} intensity={3.2} color="#ffffff" castShadow />
                {/* Soft rim light to accentuate casing, flanges, shaft and ribs against navy background */}
                <directionalLight position={[-7, 4, -5]} intensity={2.2} color="#93c5fd" />
                <spotLight position={[1, 8, 3]} intensity={2.0} angle={0.6} penumbra={0.7} color="#ffffff" />
                <pointLight position={[-2, -2, 4]} intensity={0.8} color="#cbd5e1" />

                <Suspense fallback={null}>
                  <group rotation={[rotationX, rotationY, 0]} scale={0.95}>
                    <MarinePumpModel explode={0} />
                  </group>
                  <ContactShadows position={[0, -1.5, 0]} opacity={0.65} scale={10} blur={2} far={4} color="#020617" />
                </Suspense>
              </Canvas>

              {/* Drag Interaction Hint Overlay */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none flex items-center gap-2 bg-background/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-border/80 text-xs font-mono text-muted-foreground shadow-md">
                <MoveHorizontal className="w-4 h-4 text-[#FF6A13] animate-pulse" />
                <span>Drag to rotate</span>
              </div>
            </div>
          </motion.div>

          {/* MOBILE BUTTONS (Order 3 on mobile: heading -> 3D pump -> buttons) */}
          <div className="order-3 lg:hidden w-full flex flex-col sm:flex-row gap-3 mt-2">
            <a
              href="#products"
              className="btn-primary min-h-[3.25rem] w-full justify-center text-xs font-mono tracking-wider bg-[#FF6A13] hover:bg-[#e0590a] text-white shadow-md"
            >
              <p className="btn-label">Explore Parts</p>
            </a>
            <a
              href="#contact"
              className="btn-primary min-h-[3.25rem] w-full justify-center text-xs font-mono tracking-wider bg-[#FF6A13] hover:bg-[#e0590a] text-white shadow-md"
            >
              <p className="btn-label">Request a Quote</p>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
