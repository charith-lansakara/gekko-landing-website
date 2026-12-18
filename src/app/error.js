"use client";

import ErrorMain from "@/components/layout/main/ErrorMain";
import PageWrapper from "@/components/shared/wrappers/PageWrapper";

export default function Error() {
	return (
		<PageWrapper isHeaderTop={false} footerType={"inner"}>
			<ErrorMain title={"404"} text={"404"} />
		</PageWrapper>
	);
}
