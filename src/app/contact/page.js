import ContactMain from "@/components/layout/main/ContactMain";
import PageWrapper from "@/components/shared/wrappers/PageWrapper";

export default function Contact() {
	return (
		<PageWrapper isHeaderTop={false} footerType={6}>
			<ContactMain />
		</PageWrapper>
	);
}
