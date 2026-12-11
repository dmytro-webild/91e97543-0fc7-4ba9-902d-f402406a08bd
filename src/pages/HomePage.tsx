import HeroParticleTruck from "@/components/sections/hero/HeroParticleTruck";
import PricingTierCards from "@/components/sections/pricing/PricingTierCards";
import TestimonialParticleRoad from "@/components/sections/testimonial/TestimonialParticleRoad";
import FaqLimeAccordion from "@/components/sections/faq/FaqLimeAccordion";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import ParticleYardStage from "@/components/kit/ParticleYardStage";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

export default function HomePage() {
  return (
    <>
      <ParticleYardStage
        introDelay={2.1}
        variant="logistics"
      />

      <LoaderNotchSplit
        brand="JIN MARINE SYSTEMS"
      />

      <div id="home" data-webild-section="HeroParticleTruck" data-webild-section-id="HeroParticleTruck-1" data-section="home" data-scene>
        <HeroParticleTruck
          label="Marine Parts Supplier"
          title="Pumps, Valves & Spares"
          description="Essential fluid handling components and replacement parts for commercial vessels and offshore facilities."
          primaryButton={{
            text: "Explore parts",
            href: "#pricing"
          }}
          secondaryButton={{
            text: "Request a quote",
            href: "#contact"
          }}
          introDelay={2.1}
        />
      </div>

      <div id="pricing" data-webild-section="PricingTierCards" data-webild-section-id="PricingTierCards-1" data-section="pricing" data-gallery>
        <PricingTierCards
          title="Our Components"
          items={[
            {
              label: "Fluid Pumps",
              title: "Pumps & Seals",
              description: "High-efficiency seawater centrifugal pumps and mechanical seal kits for vessel systems.",
              features: [
                "Centrifugal seawater pumps",
                "Mechanical shaft seals",
                "Impellers and casings",
                "Direct replacement kits"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/3d-rendering-hydraulic-elements_23-2149333343.jpg",
              imageAlt: "3d rendering of hydraulic elements",
              cta: {
                text: "Request Quote",
                href: "#contact"
              }
            },
            {
              label: "Valves",
              title: "Valves & Actuators",
              description: "Durable control valves, butterfly valves, and pneumatic actuators for marine fluid handling.",
              features: [
                "Butterfly and ball valves",
                "Pneumatic actuators",
                "High-pressure check valves",
                "Seawater control systems"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/spare-part-water-pump-isolated-white_627829-7477.jpg",
              imageAlt: "Spare part for water pump isolated on white",
              cta: {
                text: "Request Quote",
                href: "#contact"
              }
            },
            {
              label: "Piping",
              title: "Piping & Flanges",
              description: "Standardized marine piping components, round flanges, and heavy-duty connectors for offshore.",
              features: [
                "Standard flange sets",
                "High-pressure piping",
                "Gaskets and fasteners",
                "Offshore line components"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/inside-view-pipe-tube-pipeline-construction_342744-362.jpg",
              imageAlt: "Inside view of pipe tube on a pipeline construction",
              cta: {
                text: "Request Quote",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial-particle-road-1" data-webild-section="TestimonialParticleRoad" data-webild-section-id="TestimonialParticleRoad-1" data-section="testimonial-particle-road-1">
        <TestimonialParticleRoad
          label="Procurement Feedback"
          quote="The replacement centrifugal seawater pump arrived in Houston on schedule with exact flange dimensions."
          name="Caleb Hayes"
          role="Chief Engineer"
          company="Maritime Fleet Services"
          avatarSrc="https://img.b2bpic.net/free-photo/portrait-male-engineer-working-field-engineers-day-celebration_23-2151615059.jpg"
        />
      </div>

      <div id="faq-lime-accordion-1" data-webild-section="FaqLimeAccordion" data-webild-section-id="FaqLimeAccordion-1" data-section="faq-lime-accordion-1">
        <FaqLimeAccordion
          label="Procurement details"
          title="Before you place an order"
          description="Clear details on how we supply parts to vessels and ports globally."
          contactLabel="Need assistance?"
          contactTitle="Speak directly with our marine engineering support team."
          contactButton={{
            text: "Contact us",
            href: "#contact"
          }}
          items={[
            {
              title: "What is the typical lead time?",
              description: "Standard items ship within 24 to 48 hours. Custom or specialized components depend on port location and stock availability."
            },
            {
              title: "Do you offer international shipping?",
              description: "Yes, we ship directly to major ports and shipyards worldwide."
            },
            {
              title: "How do I identify the exact part required?",
              description: "Provide your vessel name, IMO number, and the part serial number from the existing casing or equipment plate."
            },
            {
              title: "Are replacement seals and impellers sold separately?",
              description: "Yes. We supply individual impellers, mechanical seals, wear rings, and shafts for standard pump maintenance."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Quote Request"
          title="Request pricing and vessel parts quote"
          description="Send your vessel details and required parts list for a direct quote."
          itemsTitle="What happens next"
          items={[
            "We review vessel details and specs",
            "We check immediate parts availability",
            "We send an itemized commercial quote"
          ]}
          note="Direct response within 24 hours"
          topics={[
            "Centrifugal Pumps",
            "Valves & Actuators",
            "Piping & Flanges",
            "Deck Machinery"
          ]}
          submitText="Request Quote"
          labels={{
            name: "Full name",
            role: "Role or title",
            phone: "Phone number",
            email: "Email address",
            company: "Company or vessel name",
            topic: "Product category"
          }}
          successText="Your request was received. We will send pricing within one business day."
          sendingText="Sending request..."
          errorText="Could not send. Please email sales@jinmarine.com directly."
          placeholders={{
            name: "",
            role: "",
            phone: "",
            email: "",
            company: "",
            topic: ""
          }}
        />
      </div>
    </>
  );
}
