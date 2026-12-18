import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";

const About11 = () => {
  return (
    <section className="tj-about-info section-space">
      <div className="container">
        <div className="row rg-30 justify-content-between">
          <div className="col-lg-6 col-md-12">
            <div className="pricing-left-content">
              <div className="sec-heading mb-0">
                <span className="sub-title wow fadeInUp" data-wow-delay="0.1s">
                  About our company
                </span>
                <h2 className="sec-title text-anim">
                  Empowering Smarter Business Growth with Intelligent CRM
                  Solutions
                </h2>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-12">
            <div className="desc mb-30 wow fadeInUp" data-wow-delay="0.3s">
              <p>
                Our mission is to help businesses of all sizes simplify
                operations, improve collaboration, and scale efficiently with
                powerful CRM software for small business teams. As an affordable
                CRM software for growing businesses, Gekko combines smart
                workflows, operational visibility, and team management into one
                connected platform designed for modern organizations.
              </p>
              <p>
                We are committed to delivering exceptional value through
                innovative technology, streamlined processes, and scalable
                business solutions that help teams work smarter and grow faster.
              </p>
            </div>
            <div className="about-btn wow fadeInUp" data-wow-delay="0.5s">
              <ButtonPrimary text={"Learn more"} url={"/contact"} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About11;
