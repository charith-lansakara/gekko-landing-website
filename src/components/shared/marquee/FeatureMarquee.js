"use client";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const FeatureMarquee = () => {
  const marqueeItems = [
    "Lead Management",
    "Sales Automation",
    "CRM Analytics",
    "Team Collaboration",
    "Pipeline Tracking",
    "Business Growth",
    "Workflow Automation",
    "Customer Insights",
    "Performance Reports",
    "Smart Operations",
    "Lead Management",
    "Sales Automation",
    "CRM Analytics",
    "Business Growth",
  ];
  const { isRtl } = {};
  return (
    <section className="tj-marquee-section">
      <div className="marquee-slider-wrapper">
        <Swiper
          spaceBetween={0}
          slidesPerView="auto"
          freeMode={true}
          centeredSlides={true}
          loop={true}
          speed={4000}
          allowTouchMove={false}
          autoplay={{
            delay: 1,
            disableOnInteraction: true,
          }}
          dir={`${isRtl ? "rtl" : "ltr"}`}
          modules={[Autoplay]}
          className="marquee-slider"
          wrapperClass="marquee-wrapper"
        >
          {marqueeItems?.length
            ? marqueeItems?.map((title, idx) => (
                <SwiperSlide key={idx} className="marquee-item">
                  <div className="marquee-title">
                    <h3 className="text">{title}</h3>
                  </div>
                  <div className="marquee-icons">
                    <img src="/images/icons/marquee-icon.svg" alt="Icons" />
                  </div>
                </SwiperSlide>
              ))
            : ""}
        </Swiper>
      </div>
    </section>
  );
};

export default FeatureMarquee;
