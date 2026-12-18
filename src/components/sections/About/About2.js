"use client";
import { useState } from "react";
import FunfactSingle from "@/components/shared/funfact/FunfactSingle";
import BookDemoModal from "@/components/modals/BookDemoModal";
import FreeTrialModal from "@/components/modals/FreeTrialModal";

const About2 = () => {
  const [demoOpen, setDemoOpen] = useState(false);
  const [trialOpen, setTrialOpen] = useState(false);

  return (
    <section className="tj-about-section-two section-space">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="about-wrapper">
              <div className="about-images-group-one hover:shine wow fadeInUp">
                <img src="/images/about/h2-about-1.png" alt="Images" />
              </div>

              <div className="about-content-two">
                <div className="sec-heading style-2">
                  <span
                    className="sub-title wow fadeInUp"
                    data-wow-delay="0.1s"
                  >
                    Smart CRM & Lead Management Platform
                  </span>

                  <h2 className="sec-title text-anim">
                    Empowering Smarter Business Operations
                  </h2>

                  <div className="desc wow fadeInUp" data-wow-delay="0.3s">
                    <p>
                      Gekko helps businesses streamline lead management, sales
                      operations, customer communication, and team collaboration
                      through one intelligent CRM platform. Built for growing
                      teams, it improves workflow visibility, productivity, and
                      operational efficiency across departments.
                    </p>
                  </div>

                  <div
                    className="about-feature-item wow fadeInUp"
                    data-wow-delay="0.5s"
                  >
                    <div className="feature-box">
                      <div className="feature-left">
                        <div className="check-list-one">
                          <ul>
                            <li>
                              <i className="tji-double-check"></i>Smart lead
                              &amp; sales management
                            </li>
                            <li>
                              <i className="tji-double-check"></i>Team
                              collaboration &amp; project workspaces
                            </li>
                            <li>
                              <i className="tji-double-check"></i>Reports,
                              analytics &amp; performance insights
                            </li>
                          </ul>
                        </div>

                        {/* ── CTA buttons — identical inner markup to ButtonPrimary ── */}
                        <div className="about-button-group">
                          {/* Start Free Trial — same as tj-primary-btn (filled) */}
                          {/* Start Free Trial — same as tj-primary-btn (filled) */}
                          <button
                            type="button"
                            className="tj-primary-btn"
                            onClick={() => setTrialOpen(true)}
                          >
                            <span className="btn_inner">
                              <span className="btn_icon">
                                <span>
                                  <i className="tji-arrow-right"></i>
                                  <i className="tji-arrow-right"></i>
                                </span>
                              </span>
                              <span className="btn_text">
                                <span>Start Free Trial</span>
                              </span>
                            </span>
                          </button>

                          {/* Book a Demo — outline variant */}
                          <button
                            type="button"
                            className="tj-primary-btn"
                            onClick={() => setDemoOpen(true)}
                          >
                            <span className="btn_inner">
                              <span className="btn_icon">
                                <span>
                                  <i className="tji-arrow-right"></i>
                                  <i className="tji-arrow-right"></i>
                                </span>
                              </span>
                              <span className="btn_text">
                                <span>Book a Demo</span>
                              </span>
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="funfact-item-two">
                <div className="funfact-box">
                  <FunfactSingle currentValue={6} symbol={"+"} />
                  <span className="sub-title">
                    Core business modules connected in one unified platform.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BookDemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
      <FreeTrialModal isOpen={trialOpen} onClose={() => setTrialOpen(false)} />
    </section>
  );
};

export default About2;
