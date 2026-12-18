import Accordion from "@/components/shared/accordion/Accordion";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";

const About10 = () => {
  return (
    <section className="h10-about-section section-space">
      <div className="container">
        <div className="row align-items-xxl-center">
          <div className="col-lg-6 order-lg-1 order-2">
            <div className="overview-img wow fadeInUp" data-wow-delay="0.3s">
              <img src="/images/about/h10-about.png" alt="" />
            </div>
          </div>
          <div className="col-lg-6 order-lg-2 order-1">
            <div className="h10-about-content-wrap">
              <div className="sec-heading style-2 ">
                <span className="sub-title wow fadeInUp" data-wow-delay="0.2s">
                  SMART CRM & LEAD MANAGEMENT PLATFORM
                </span>
                <h2 className="sec-title text-anim">
                  Building Smarter Businesses Through Strategic CRM Solutions
                </h2>
              </div>
              <Accordion>
                <div
                  className="h6-insight_accordion h10-about-accordion wow fadeInUp"
                  data-wow-delay="0.3s"
                  id="about10Accordion"
                >
                  <div className="accordion_item">
                    <button
                      className="accordion_title"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseOne"
                      aria-expanded="true"
                    >
                      <span className="subtitle">01.</span>
                      <span className="title">
                        Smart Sales & Lead Management
                      </span>
                    </button>
                    <div
                      id="collapseOne"
                      className="accordion_desc collapse show"
                      data-bs-parent="#about10Accordion"
                    >
                      <div className="accordion-body">
                        Track leads, manage pipelines, assign teams, and monitor
                        conversions with a powerful simple CRM to manage leads
                        and customers designed to improve sales visibility and
                        workflow efficiency.
                      </div>
                    </div>
                  </div>

                  <div className="accordion_item">
                    <button
                      className="accordion_title collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseTwo"
                      aria-expanded="false"
                    >
                      <span className="subtitle">02.</span>
                      <span className="title">
                        Team Productivity & Collaboration
                      </span>
                    </button>
                    <div
                      id="collapseTwo"
                      className="accordion_desc collapse"
                      data-bs-parent="#about10Accordion"
                    >
                      <div className="accordion-body">
                        Improve coordination across departments with shared
                        workspaces, internal ticketing, meeting scheduling,
                        reminders, and collaborative tools through a connected
                        cloud based CRM for remote teams.
                      </div>
                    </div>
                  </div>

                  <div className="accordion_item">
                    <button
                      className="accordion_title collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseThree"
                      aria-expanded="false"
                    >
                      <span className="subtitle">03.</span>
                      <span className="title">
                        Reporting, Insights & Performance Tracking
                      </span>
                    </button>
                    <div
                      id="collapseThree"
                      className="accordion_desc collapse"
                      data-bs-parent="#about10Accordion"
                    >
                      <div className="accordion-body">
                        Gain complete visibility into sales performance,
                        utilization, targets, and operational efficiency with
                        real-time dashboards, analytics, and intelligent
                        reporting tools built for growing businesses.
                      </div>
                    </div>
                  </div>
                </div>
              </Accordion>

              <div className="btn-area wow fadeInUp" data-wow-delay="0.5s">
                <ButtonPrimary text={"Know more us"} url={"/about"} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About10;
