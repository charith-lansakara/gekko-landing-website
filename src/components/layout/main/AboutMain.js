import About11 from "@/components/sections/About/About11";
// import Brands1 from "@/components/sections/brands/Brands1";
import Cta1 from "@/components/sections/cta/Cta1";
import Features from "@/components/sections/features/Features";
import Funfact3 from "@/components/sections/funfacts/Funfact3";
import AboutHeroInner from "@/components/sections/heros/AboutHeroInner";
import Skills1 from "@/components/sections/Skills/Skills1";
// import Team8 from "@/components/sections/teams/Team8";
import Testimonials2 from "@/components/sections/testimonials/Testimonials2";

const AboutMain = () => {
	return (
		<main>
			<AboutHeroInner title={"About"} text={"About"} />
			<About11 />
			<Features type={2} />
			<Funfact3 />
			{/* <Team8 /> */}
			<Skills1 />
			<Testimonials2 type={3} />
			{/* <Brands1 /> */}
			<Cta1 />
		</main>
	);
};

export default AboutMain;
