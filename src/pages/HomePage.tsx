import HeroMarineStudio from "@/components/sections/hero/HeroMarineStudio";
import ExplodedViewSection from "@/components/sections/exploded/ExplodedViewSection";
import ProductRangeGrid from "@/components/sections/products/ProductRangeGrid";
import QuoteRequestForm from "@/components/sections/contact/QuoteRequestForm";
import ParticleYardStage from "@/components/kit/ParticleYardStage";
import { marineParts } from "@/components/kit/particleShapes/marineParts";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

export default function HomePage() {
  return (
    <>
      <ParticleYardStage
        introDelay={2.1}
        set={marineParts}
      />

      <LoaderNotchSplit
        brand="JIN MARINE SYSTEMS"
      />

      <div id="home" data-webild-section="HeroMarineStudio" data-webild-section-id="HeroMarineStudio-1" data-section="home" data-scene>
        <HeroMarineStudio />
      </div>

      <div id="exploded-view" data-webild-section="ExplodedViewSection" data-webild-section-id="ExplodedViewSection-1" data-section="exploded-view">
        <ExplodedViewSection />
      </div>

      <div id="products" data-webild-section="ProductRangeGrid" data-webild-section-id="ProductRangeGrid-1" data-section="products">
        <ProductRangeGrid />
      </div>

      <div id="contact" data-webild-section="QuoteRequestForm" data-webild-section-id="QuoteRequestForm-1" data-section="contact">
        <QuoteRequestForm />
      </div>
    </>
  );
}
