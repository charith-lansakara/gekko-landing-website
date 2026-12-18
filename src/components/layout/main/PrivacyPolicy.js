import Link from "next/link";

import PrivacyPolicyHeroInner from "@/components/sections/heros/PrivacyPolicyHeroInner";
import PrivacyPolicy1 from "@/components/sections/privacy-policy/PrivacyPolicy1";

const PrivacyPolicy = () => {
  return (
    <main>
      <PrivacyPolicyHeroInner title={"Privacy Policy"} text={"Privacy Policy"} />
      <PrivacyPolicy1 />
    </main>
  );
};

export default PrivacyPolicy;
