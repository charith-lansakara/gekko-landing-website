import PrivacyPolicy from "@/components/layout/main/PrivacyPolicy";
import PageWrapper from "@/components/shared/wrappers/PageWrapper";

export default function PrivacyPolicyPage() {
	return (
		<PageWrapper isHeaderTop={false} footerType={6}>
			<PrivacyPolicy />
		</PageWrapper>
	);
}
