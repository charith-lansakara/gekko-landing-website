import Link from "next/link";

import TermsAndConditionsHeroInner from "@/components/sections/heros/TermsAndConditionsHeroInner";
import TermsAndConditions1 from "@/components/sections/terms-and-conditions/TermsAndConditions1";

const TermsAndConditions = () => {
  return (
    <main>
      <TermsAndConditionsHeroInner title={"Terms & Conditions"} text={"Terms & Conditions"} />
      <TermsAndConditions1 />
    </main>
  );
};

export default TermsAndConditions;
