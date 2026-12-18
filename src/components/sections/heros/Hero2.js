"use client";

import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";

const Hero2 = () => {
  const { isRtl } = {};
  const heroSlides = [
    {
      subtitle: "All-in-One CRM Software",
      title: "Manage Leads, Teams & Operations in One Powerful CRM",
      img: "/images/slider/slider-1.png",
    },
    {
      subtitle: "Smart Team Management",
      title: "Built for High-Performance Sales & Operational Teams",
      img: "/images/slider/slider-2.png",
    },
    {
      subtitle: "AI-Powered Operations",
      title: "Smarter Workflows. Better Productivity. Faster Growth",
      img: "/images/slider/slider-3.png",
    },
  ];

  function updateDashWidth(swiper) {
    const dashInner = swiper.el.querySelector(".dash-inner");

    if (dashInner) {
      const realIndex = swiper.realIndex;
      const totalSlides = swiper.slides.length;
      const progressPercent = ((realIndex + 1) / totalSlides) * 100;
      dashInner.style.width = progressPercent + "%";
    }
  }

  return (
    <section className="tj-hero-slider style-1">
      <Swiper
        speed={2000}
        loop={true}
        effect="fade"
        dir={`${isRtl ? "rtl" : "ltr"}`}
        modules={[Pagination, Autoplay, Navigation, EffectFade]}
        pagination={{
          el: ".tj-sw-pagination",
          type: "fraction",
          clickable: true,
          renderFraction: (currentClass, totalClass) =>
            `<span class="${currentClass}"></span>` +
            ` <span class="dash"><span class="dash-inner"></span></span> ` +
            `<span class="${totalClass}"></span>`,
        }}
        navigation={{ prevEl: ".tj-btn-prev", nextEl: ".tj-btn-next" }}
        autoplay={{ delay: 5000 }}
        onInit={(swiper) => updateDashWidth(swiper)}
        onSlideChange={(swiper) => updateDashWidth(swiper)}
        className="full-slider-active"
      >
        {heroSlides.map(({ img, title, subtitle }, idx) => (
          <SwiperSlide key={idx}>
            <section
              className="tj-slider-section"
              style={{ backgroundImage: `url(${img})` }}
            >
              <div className="container">
                <div className="row">
                  <div className="slider-wrapper">
                    <div className="slider-content">
                      <span className="sub-title">{subtitle}</span>
                      <h1 className="slider-title">{title}</h1>
                      <ButtonPrimary
                        text={"Free consultation"}
                        url={"/contact"}
                        className={"slider-button"}
                      />
                    </div>

                    {/* <div className="slider-feature-box">
											<div className="slider-logo">
												<img src="/images/icons/slider-award.svg" alt="Icons" />
											</div>
											<div className="desc">
												<p>
													Transform your business growth with expert consultancy
													services by our team of seasoned consultants
													unparalleled.
												</p>
											</div>
											<div className="slider-shape">
												<img
													src="/images/shapes/slider-shapes.png"
													alt="Shapes"
												/>
											</div>
										</div> */}
                  </div>
                </div>
              </div>
            </section>
          </SwiperSlide>
        ))}

        <div className="tj-navigation">
          <div className="tj-btn tj-btn-prev">
            <i className="tji-angle-left"></i>
          </div>
          <div className="tj-sw-pagination"></div>
          <div className="tj-btn tj-btn-next">
            <i className="tji-angle-right"></i>
          </div>
        </div>
      </Swiper>
    </section>
  );
};

export default Hero2;
