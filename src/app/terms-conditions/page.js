import TermsAndConditions from "@/components/layout/main/TermsAndConditions";
import PageWrapper from "@/components/shared/wrappers/PageWrapper";

export default function TermsConditionsPage() {
	return (
		<PageWrapper isHeaderTop={false} footerType={6}>
			<TermsAndConditions />
		</PageWrapper>
	);
}
