import modifyNumber from "@/libs/modifyNumber";
import Link from "next/link";

const ServiceCard2 = ({ service, idx, lastItem }) => {
	const { title, desc, shortDesc, buttonText, id, totalProject, iconName, img, bgImg, svg } =
		service || {};
	return (
		<div className="service-style-2">
			<div className="service-icon">
				<i className={iconName ? iconName : "tji-optimization"}></i>
			</div>
			<div className="service-content">
				<span className="number">{modifyNumber(id)}</span>
				<h4 className="title">
					<Link href={`/services/${id}`}>{title}</Link>
				</h4>
				<div className="desc">
					<p>
						{shortDesc}
					</p>
				</div>
				{/* <Link className="service-button text-btn" href={`/services/${id}`}>
					{buttonText || "Learn More"} <i className="tji-arrow-right"></i>
				</Link> */}
				<Link className="service-button text-btn" href={`#`}>
					{buttonText || "Learn More"} <i className="tji-arrow-right"></i>
				</Link>
			</div>
			<div className="thumb">
				<img
					src={bgImg ? bgImg : "/images/service/h1-service-1.webp"}
					alt="image"
				/>
			</div>
		</div>
	);
};

export default ServiceCard2;
