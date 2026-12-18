import LoginMain from "@/components/layout/main/LoginMain";
import PageWrapper from "@/components/shared/wrappers/PageWrapper";

export default function Login() {
	return (
		<PageWrapper isHeaderTop={false} footerType={"inner"}>
			<LoginMain />
		</PageWrapper>
	);
}
