import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="filled" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="JIN MARINE SYSTEMS"
          navItems={[
            {
              name: "Overview",
              href: "#home"
            },
            {
              name: "Exploded View",
              href: "#exploded-view"
            },
            {
              name: "Product Range",
              href: "#products"
            },
            {
              name: "Request Quote",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Request a Quote",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Explore Parts",
            href: "#products"
          }}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="JIN MARINE SYSTEMS"
          note="Supplier of high-quality marine centrifugal pumps, valves, and replacement components for vessels and offshore facilities."
          columns={[
            {
              title: "Products",
              links: [
                {
                  text: "Pumps & Seals",
                  href: "#products"
                },
                {
                  text: "Valves & Actuators",
                  href: "#products"
                },
                {
                  text: "Piping & Flanges",
                  href: "#products"
                },
                {
                  text: "Deck Machinery Parts",
                  href: "#products"
                }
              ]
            },
            {
              title: "Support & Orders",
              links: [
                {
                  text: "Request a Quote",
                  href: "#contact"
                },
                {
                  text: "Vessel Spares Inquiry",
                  href: "#contact"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "LinkedIn",
              href: "#"
            },
            {
              text: "Email Sales",
              href: "mailto:sales@jinmarine.com"
            }
          ]}
          copyright="© 2026 JIN MARINE SYSTEMS. All rights reserved."
          legal="Privacy Policy, Terms of Supply"
        />
      </footer>
    </div>
  );
}
