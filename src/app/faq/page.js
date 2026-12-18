import FaqMain from "@/components/layout/main/FaqMain";
import PageWrapper from "@/components/shared/wrappers/PageWrapper";

export default function Faq() {
	return (
		<PageWrapper isHeaderTop={false} footerType={"inner"}>
			<FaqMain />
		</PageWrapper>
	);
}
