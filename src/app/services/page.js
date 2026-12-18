import ServicesMain from "@/components/layout/main/ServicesMain";
import PageWrapper from "@/components/shared/wrappers/PageWrapper";

export default function Services() {
	return (
		<PageWrapper isHeaderTop={false} footerType={"inner"}>
			<ServicesMain />
		</PageWrapper>
	);
}
