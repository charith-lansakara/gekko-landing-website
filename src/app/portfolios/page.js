import PortfoliosMain from "@/components/layout/main/PortfoliosMain";
import PageWrapper from "@/components/shared/wrappers/PageWrapper";

export default function Portfolios() {
	return (
		<PageWrapper isHeaderTop={false} footerType={"inner"}>
			<PortfoliosMain />
		</PageWrapper>
	);
}
