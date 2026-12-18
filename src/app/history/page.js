import HistoryMain from "@/components/layout/main/HistoryMain";
import PageWrapper from "@/components/shared/wrappers/PageWrapper";

export default function History() {
	return (
		<PageWrapper isHeaderTop={false} footerType={"inner"}>
			<HistoryMain />
		</PageWrapper>
	);
}
