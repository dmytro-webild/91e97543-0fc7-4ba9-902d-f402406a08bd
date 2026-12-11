import { motion, useReducedMotion } from "motion/react";
import { useSiteForm } from "@/components/kit/submitForm";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

export default function QuoteRequestForm() {
  const reduce = Boolean(useReducedMotion());
  const form = useSiteForm();

  return (
    <section id="contact" className="relative z-[1] w-full bg-background text-foreground py-[var(--section-space)] border-b border-border/40">
      <div className="mx-auto w-[var(--container)] flex flex-col items-center">
        
        {/* Header */}
        <div className="text-center mb-[clamp(2.5rem,5vw,4rem)] flex flex-col items-center max-w-2xl">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EXPO_OUT }}
            className="mb-[clamp(0.5rem,1vw,0.875rem)] flex items-center gap-[0.625rem]"
          >
            <div aria-hidden="true" className="size-[0.5rem] shrink-0 bg-[#FF6A13] rounded-full" />
            <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-[#FF6A13]">
              Commercial Inquiry
            </p>
          </motion.div>

          <TerminalTitleSweep
            text="Request a Quote"
            className="text-[length:var(--text-h1)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] uppercase leading-none tracking-tight text-white"
          />

          <p className="mt-[clamp(0.75rem,1.6vw,1.25rem)] text-[length:var(--text-body)] text-muted-foreground font-sans">
            Submit your vessel specifications and part requirements for pricing.
          </p>
        </div>

        {/* Form Terminal Card */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EXPO_OUT }}
          className="relative w-full max-w-3xl rounded-[var(--radius-card)] bg-deep p-[clamp(1.5rem,3.4vw,3rem)] text-deep-foreground border border-border/60 shadow-2xl"
        >
          {/* Subtle Terminal Top Tab */}
          <div aria-hidden="true" className="absolute bottom-[calc(100%-1px)] left-[16%] right-[16%] h-[0.875rem] bg-deep border-t border-x border-border/60 [clip-path:polygon(0.875rem_0,calc(100%-0.875rem)_0,100%_100%,0_100%)]" />

          {form.sent ? (
            /* Confirmation on successful connection */
            <div className="flex flex-col items-center text-center py-10">
              <div className="w-16 h-16 rounded-full bg-[#FF6A13]/20 border border-[#FF6A13] flex items-center justify-center text-[#FF6A13] mb-4">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="text-2xl font-semibold text-white uppercase [font-family:var(--font-heading)] mb-2">
                Quote Request Transmitted
              </h3>
              <p className="text-muted-foreground max-w-md text-sm font-sans leading-relaxed">
                Thank you. Your request details have been transmitted directly to our sales engineering team.
              </p>
            </div>
          ) : (
            <form onSubmit={form.onSubmit} className="flex flex-col gap-[clamp(1.25rem,2.4vw,2rem)]">
              {form.honeypot}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-[clamp(1.25rem,2.4vw,2rem)]">
                {/* Company Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="company" className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    Company Name <span className="text-[#FF6A13]">*</span>
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    required
                    placeholder="e.g. Maritime Fleet Corp"
                    className="w-full bg-background/50 border border-border/60 rounded-[var(--radius)] px-4 py-3 text-sm text-white placeholder:text-muted-foreground/60 outline-none focus:border-[#FF6A13] transition-colors"
                  />
                </div>

                {/* Email Address */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    Email Address <span className="text-[#FF6A13]">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="e.g. "
                    className="w-full bg-background/50 border border-border/60 rounded-[var(--radius)] px-4 py-3 text-sm text-white placeholder:text-muted-foreground/60 outline-none focus:border-[#FF6A13] transition-colors"
                  />
                </div>
              </div>

              {/* Vessel Name or IMO Number (Optional) */}
              <div className="flex flex-col gap-2">
                <label htmlFor="vessel" className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Vessel Name or IMO Number <span className="text-muted-foreground/60 font-normal lowercase">(optional)</span>
                </label>
                <input
                  type="text"
                  id="vessel"
                  name="vessel"
                  placeholder="e.g. MV Pacific Trader / IMO 9876543"
                  className="w-full bg-background/50 border border-border/60 rounded-[var(--radius)] px-4 py-3 text-sm text-white placeholder:text-muted-foreground/60 outline-none focus:border-[#FF6A13] transition-colors"
                />
              </div>

              {/* Request Details */}
              <div className="flex flex-col gap-2">
                <label htmlFor="details" className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Request Details <span className="text-[#FF6A13]">*</span>
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={4}
                  required
                  placeholder="Specify required pump models, valve dimensions, flange sizes, or part numbers..."
                  className="w-full bg-background/50 border border-border/60 rounded-[var(--radius)] px-4 py-3 text-sm text-white placeholder:text-muted-foreground/60 outline-none focus:border-[#FF6A13] transition-colors resize-y"
                />
              </div>

              {/* Error state */}
              {form.failed && (
                <div className="flex items-center gap-2 p-3 bg-red-950/40 border border-red-800/60 rounded text-red-200 text-xs font-mono">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                  <span>Could not submit quote request. Please try again.</span>
                </div>
              )}

              {/* Submit Button */}
              <div className="mt-2">
                <button
                  type="submit"
                  disabled={form.sending}
                  className="btn-primary min-h-[3.5rem] w-full text-xs font-mono tracking-wider uppercase bg-[#FF6A13] hover:bg-[#e0590a] text-white shadow-lg flex items-center justify-center gap-2"
                >
                  <p className="btn-label flex items-center gap-2">
                    {form.sending ? (
                      <span>Sending Request...</span>
                    ) : (
                      <>
                        <span>Request Quote</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </p>
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
