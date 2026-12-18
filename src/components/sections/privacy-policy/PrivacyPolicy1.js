"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const PrivacyPolicy = () => {
  const lastUpdated = "May 21, 2025";
  const [activeSection, setActiveSection] = useState("information-we-collect");
  const [expandedItems, setExpandedItems] = useState({});

  const sections = [
    {
      id: "information-we-collect",
      number: "01",
      title: "Information We Collect",
      icon: "tji-search",
      color: "var(--tj-color-theme-primary)",
      items: [
        {
          label: "Personal Information",
          text: "We collect information you provide directly to us, such as your name, email address, phone number, and company details when you fill out our contact forms, request a consultation, or subscribe to our newsletter.",
        },
        {
          label: "Usage Data",
          text: "We automatically collect certain information about how you interact with our website, including your IP address, browser type, referring URLs, pages visited, and the date and time of your visits.",
        },
        {
          label: "Cookies & Tracking",
          text: "We use cookies and similar tracking technologies to track activity on our website and hold certain information to improve and personalize your experience. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.",
        },
      ],
    },
    {
      id: "how-we-use",
      number: "02",
      title: "How We Use Your Information",
      icon: "tji-chat",
      color: "var(--tj-color-theme-primary)",
      items: [
        {
          label: "Service Delivery",
          text: "To provide, operate, and maintain our services, respond to your inquiries, process your consultation requests, and send you related information including confirmations and technical notices.",
        },
        {
          label: "Communication",
          text: "To send you marketing and promotional communications where you have opted in. You may opt out of these communications at any time by following the unsubscribe instructions in the email.",
        },
        {
          label: "Analytics & Improvement",
          text: "To understand how visitors interact with our website, monitor and analyze trends and usage, detect and prevent technical issues, and improve the overall quality of our services.",
        },
      ],
    },
    {
      id: "information-sharing",
      number: "03",
      title: "Information Sharing",
      icon: "tji-location",
      color: "var(--tj-color-theme-primary)",
      items: [
        {
          label: "Third-Party Service Providers",
          text: "We may share your information with trusted third-party vendors and service providers that perform services on our behalf, such as hosting, analytics, email delivery, and customer support. These parties are obligated to keep your information confidential.",
        },
        {
          label: "Legal Requirements",
          text: "We may disclose your information if required to do so by law or in response to valid requests by public authorities, such as a court or government agency, to comply with a legal obligation.",
        },
        {
          label: "Business Transfers",
          text: "In the event of a merger, acquisition, or sale of all or a portion of our assets, your information may be transferred as part of that transaction. We will provide notice before your information becomes subject to a different privacy policy.",
        },
      ],
    },
    {
      id: "data-security",
      number: "04",
      title: "Data Security",
      icon: "tji-double-check",
      color: "var(--tj-color-theme-primary)",
      items: [
        {
          label: "Security Measures",
          text: "We implement appropriate technical and organizational security measures designed to protect your personal information from unauthorized access, accidental loss, disclosure, and alteration. These include encryption, secure servers, and access controls.",
        },
        {
          label: "Data Retention",
          text: "We retain your personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law.",
        },
      ],
    },
    {
      id: "your-rights",
      number: "05",
      title: "Your Rights",
      icon: "tji-phone",
      color: "var(--tj-color-theme-primary)",
      items: [
        {
          label: "Access & Correction",
          text: "You have the right to access the personal information we hold about you and to request corrections of any inaccurate data. You may also request that we delete your personal data, subject to certain legal limitations.",
        },
        {
          label: "Data Portability",
          text: "You have the right to receive a copy of your personal data in a structured, commonly used, and machine-readable format, and to transmit that data to another controller without hindrance from us.",
        },
        {
          label: "Withdrawal of Consent",
          text: "Where we process your personal information on the basis of consent, you have the right to withdraw that consent at any time. Withdrawal of consent does not affect the lawfulness of processing prior to withdrawal.",
        },
      ],
    },
    {
      id: "policy-updates",
      number: "06",
      title: "Policy Updates",
      icon: "tji-email",
      color: "var(--tj-color-theme-primary)",
      items: [
        {
          label: "Changes to This Policy",
          text: "We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting the new Privacy Policy on this page and updating the 'Last Updated' date. We encourage you to review this policy periodically.",
        },
        {
          label: "Continued Use",
          text: "Your continued use of our services after any changes to this Privacy Policy will constitute your acceptance of the updated terms. If you do not agree with the updated policy, please discontinue use of our services.",
        },
      ],
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            const id = entry.target.getAttribute("id");
            if (id) setActiveSection(id);
          }
        });
      },
      { threshold: 0.12, rootMargin: "-60px 0px -20% 0px" },
    );

    document
      .querySelectorAll(".privacy-item, .privacy-contact-block")
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggleItem = (sectionId, idx) => {
    const key = `${sectionId}-${idx}`;
    setExpandedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section className="tj-privacy-section section-space">
      <div className="container">
        {/* Page Header */}
        <div className="row">
          <div className="col-12">
            <div className="sec-heading text-center">
              <span className="sub-title wow fadeInUp" data-wow-delay="0.3s">
                Privacy Policy
              </span>
              <div className="desc privacy-desc-animate">
                <p>
                  At Gekko, we are committed to protecting your privacy and
                  ensuring the security of your personal information. This
                  policy explains how we collect, use, and safeguard your data.
                  We only collect information that is necessary to provide and
                  improve our services, communicate with you effectively, and
                  comply with legal obligations. Your data is handled with
                  strict confidentiality and protected through appropriate
                  security measures to prevent unauthorized access, disclosure,
                  or misuse. By using our services, you agree to the practices
                  described in this Privacy Policy.
                </p>
              </div>
              <p className="privacy-meta">
                Last Updated:{" "}
                <strong>
                  {new Date().toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </strong>
              </p>
            </div>
          </div>
        </div>

        {/* Quick Nav */}
        <div className="row">
          <div className="col-12">
            <div className="privacy-quick-nav">
              <div className="nav-track">
                {sections.map(({ id, title, number, icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => scrollTo(id)}
                    className={`nav-pill${activeSection === id ? " active" : ""}`}
                  >
                    <span className="nav-pill-icon">
                      <i className={icon} />
                    </span>
                    <span className="nav-pill-inner">
                      <span className="nav-pill-num">{number}</span>
                      <span className="nav-pill-title">{title}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Policy Sections */}
        <div className="row rg-30">
          <div className="col-lg-8 offset-lg-2">
            <div className="privacy-content-wrapper">
              {sections.map(({ id, number, title, icon, items }, sIdx) => (
                <div
                  key={id}
                  id={id}
                  className="privacy-item"
                  style={{ "--item-index": sIdx }}
                >
                  <div className="privacy-item-header">
                    <div className="privacy-icon-wrap">
                      <div className="privacy-icon-ring" />
                      <div className="privacy-icon">
                        <i className={icon}></i>
                      </div>
                    </div>
                    <div className="privacy-title-group">
                      <span className="privacy-number">{number}.</span>
                      <h4 className="privacy-title">{title}</h4>
                    </div>
                  </div>

                  <div className="privacy-item-body">
                    <ul className="privacy-list">
                      {items.map(({ label, text }, idx) => {
                        const key = `${id}-${idx}`;
                        const isOpen = expandedItems[key] !== false; // default open
                        return (
                          <li
                            key={idx}
                            className={`privacy-list-item ${isOpen ? "is-open" : ""}`}
                          >
                            <button
                              type="button"
                              className="privacy-list-header"
                              onClick={() => toggleItem(id, idx)}
                              aria-expanded={isOpen}
                            >
                              <span className="privacy-check-icon">
                                <i className="tji-double-check"></i>
                              </span>
                              <strong>{label}</strong>
                              <span
                                className="privacy-toggle-icon"
                                aria-hidden="true"
                              >
                                <svg
                                  width="14"
                                  height="14"
                                  viewBox="0 0 14 14"
                                  fill="none"
                                >
                                  <path
                                    d="M2 5L7 10L12 5"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </span>
                            </button>
                            <div className="privacy-list-body">
                              <p>{text}</p>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              ))}

              {/* Contact Block */}
              <div className="privacy-contact-block">
                <div className="privacy-contact-glow" aria-hidden="true" />

                <div className="contact-info-row">
                  <div className="contact-item style-2">
                    <div className="contact-icon">
                      <i className="tji-email"></i>
                    </div>

                    <h3 className="contact-title">Contact Us</h3>

                    <ul className="contact-list">
                      <li>
                        <Link href="mailto:info@goelv8.asia">
                          info@goelv8.asia
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="contact-item style-2">
                    <div className="contact-icon">
                      <i className="tji-location"></i>
                    </div>

                    <h3 className="contact-title">Our Office</h3>

                    <p>
                      No 11, Castle Lane,
                      <br />
                      Colombo 04, Sri Lanka
                    </p>
                  </div>
                </div>

                <div className="privacy-contact-cta">
                  <p>
                    Have questions about Gekko CRM, pricing, or support? Our
                    team is ready to help you.
                  </p>

                  <Link href="/contact" className="tj-primary-btn">
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
