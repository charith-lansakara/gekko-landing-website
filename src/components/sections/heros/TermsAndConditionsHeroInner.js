"use client";
import Link from "next/link";
import React from "react";
// import { gsap, ScrollTrigger, ScrollSmoother, SplitText } from "@/lib/gsap.config.js";
const TermsAndConditionsHeroInner = ({ title, text, breadcrums = [] }) => {
	return (
		<section
			className="tj-page-header"
			style={{ backgroundImage: `url('/images/terms-and-conditions/terms-and-conditions-hero.png')` }}
		>
			<div className="container">
				<div className="row">
					<div className="col-lg-12">
						<div className="tj-page-header-content text-center">
							<h1 className="tj-page-title text-anim">{title}</h1>
							<div className="tj-page-link wow fadeInUp" data-wow-delay="0.1s">
								<span>
									<Link href="/">
										<span>Home</span>
									</Link>
								</span>
								<span>/</span>
								{breadcrums?.length
									? breadcrums?.map(({ name, path }, idx) => (
											<React.Fragment key={idx}>
												<span>
													<Link href={path ? path : "/"}>
														<span>{name}</span>
													</Link>
												</span>
												<span>/</span>
											</React.Fragment>
									  ))
									: ""}
								<span>
									<span>{text}</span>
								</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default TermsAndConditionsHeroInner;
