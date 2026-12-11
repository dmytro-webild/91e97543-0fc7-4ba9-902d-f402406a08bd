import { motion, useReducedMotion } from "motion/react";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

interface ProductItem {
  name: string;
  description: string;
}

const PRODUCTS: ProductItem[] = [
  {
    name: "Pumps & Seals",
    description: "High-efficiency seawater centrifugal pumps and mechanical seal kits for vessel systems.",
  },
  {
    name: "Valves & Actuators",
    description: "Durable control valves, butterfly valves, and pneumatic actuators for marine fluid handling.",
  },
  {
    name: "Piping & Flanges",
    description: "Standardized marine piping components, round flanges, and heavy-duty connectors for offshore.",
  },
  {
    name: "Deck Machinery Parts",
    description: "Heavy-duty replacement parts and spares for winches, capstans, and deck equipment.",
  },
];

export default function ProductRangeGrid() {
  const reduce = Boolean(useReducedMotion());

  return (
    <section id="products" className="relative z-[1] w-full bg-[#f0f4f8] text-[#0b1426] py-[var(--section-space)] border-b border-slate-300">
      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="mb-[clamp(2.5rem,5vw,4rem)] text-left flex flex-col items-start">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EXPO_OUT }}
            className="mb-[clamp(0.5rem,1vw,0.875rem)] flex items-center gap-[0.625rem]"
          >
            <div aria-hidden="true" className="size-[0.5rem] shrink-0 bg-[#FF6A13] rounded-full" />
            <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-[#FF6A13]">
              Product Range
            </p>
          </motion.div>

          <TerminalTitleSweep
            text="Marine Parts & Equipment"
            className="text-[length:var(--text-h1)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] uppercase leading-none tracking-tight text-[#0b1426]"
          />
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--gap)]">
          {PRODUCTS.map((item, index) => (
            <motion.div
              key={item.name}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EXPO_OUT, delay: index * 0.1 }}
              className="min-w-0 flex"
            >
              <article className="bg-white border border-slate-200/80 rounded-[var(--radius-card)] p-[clamp(1.5rem,2.4vw,2.25rem)] shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between w-full">
                <div>
                  <div className="font-mono text-[length:var(--text-label)] uppercase leading-[1.3] tracking-[var(--label-tracking)] text-slate-400 mb-2">
                    0{index + 1} // COMPONENT
                  </div>
                  <h3 className="text-[length:var(--text-h3)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] uppercase text-[#0b1426] leading-tight mb-3">
                    {item.name}
                  </h3>
                  <p className="text-sm font-sans text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-100">
                  <a
                    href="#contact"
                    className="btn-primary w-full min-h-[3.25rem] inline-flex justify-center items-center text-xs font-mono tracking-wider uppercase bg-[#FF6A13] hover:bg-[#e0590a] text-white shadow-sm"
                  >
                    <p className="btn-label">Request a Quote</p>
                  </a>
                </div>
              </article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
