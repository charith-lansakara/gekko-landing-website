import About2 from "@/components/sections/About/About2";
// import Brands1 from "@/components/sections/brands/Brands1";
import Cta1 from "@/components/sections/cta/Cta1";
import Hero2 from "@/components/sections/heros/Hero2";
import Portfolios2 from "@/components/sections/portfolios/Portfolios2";
// import Progress1 from "@/components/sections/progress/Progress1";
import Services2 from "@/components/sections/services/Services2";
import Team1 from "@/components/sections/teams/Team1";
import Testimonials8 from "@/components/sections/testimonials/Testimonials8";
import FeatureMarquee from "@/components/shared/marquee/FeatureMarquee";
import Features7 from "@/components/sections/features/Features7";
import About10 from "@/components/sections/About/About10";
import Funfact2 from "@/components/sections/funfacts/Funfact2";
import Features2 from "@/components/sections/features/Features2";
import Portfolios3 from "@/components/sections/portfolios/Portfolios3";
import PricingPlan from "@/components/sections/pricing-plan/PricingPlan";
// import Faq2 from "@/components/sections/faq/Faq2";

const IndexMain2 = () => {
  return (
    <main>
      <Hero2 />
      <About2 />
      <Features7 />
      <Funfact2 />
      <Services2 />
      {/* <Team1 /> */}
      {/* <Brands1 /> */}
      <Portfolios2 />
      <FeatureMarquee />
      <Features2 />
      <Portfolios3 />
      {/* <Progress1 /> */}
      <PricingPlan />
      <Testimonials8 />
      {/* <Faq2 /> */}
      <About10 />
      <Cta1 />
    </main>
  );
};

export default IndexMain2;
