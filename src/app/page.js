import IndexMain from "@/components/layout/main/IndexMain";
import PageWrapper from "@/components/shared/wrappers/PageWrapper";
// import IndexMain2 from "@/components/layout/main/IndexMain2";

export default function Home() {
  return (
    // <PageWrapper isHeaderTop={false} needZIndex={true}>
    <PageWrapper isHeaderTop={false} needZIndex={true} footerType={6}>
      <IndexMain />
    </PageWrapper>
  );
}
