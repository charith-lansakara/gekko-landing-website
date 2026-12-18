import BlogSidebarMain from "@/components/layout/main/BlogSidebarMain";
import PageWrapper from "@/components/shared/wrappers/PageWrapper";

export default function BlogWithSidebar() {
	return (
		<PageWrapper isHeaderTop={false} footerType={"inner"}>
			<BlogSidebarMain />
		</PageWrapper>
	);
}
