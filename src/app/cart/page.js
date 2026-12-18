import CartMain from "@/components/layout/main/CartMain";
import PageWrapper from "@/components/shared/wrappers/PageWrapper";

const Cart = () => {
	return (
		<PageWrapper isHeaderTop={false} footerType={"inner"} isEcommerce={true}>
			<CartMain />
		</PageWrapper>
	);
};

export default Cart;
