import AboutMain from "@/components/layout/main/AboutMain";
import PageWrapper from "@/components/shared/wrappers/PageWrapper";

export default function About() {
	return (
		<PageWrapper isHeaderTop={false} footerType={6}>
			<AboutMain />
		</PageWrapper>
	);
}
