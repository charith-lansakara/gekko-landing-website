"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const TermsConditions = () => {
  const lastUpdated = "May 21, 2025";
  const [activeSection, setActiveSection] = useState(null);
  const [readProgress, setReadProgress] = useState(0);
  const sectionRefs = useRef({});

  const sections = [
    {
      id: "acceptance",
      number: "01",
      title: "Acceptance of Terms",
      icon: "tji-check",
      content: [
        "By accessing and using Gekko's website and services, you confirm that you have read, understood, and agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you may not access or use our services.",
        "These terms apply to all visitors, users, and anyone else who accesses or uses our services. We reserve the right to update or change these terms at any time, and it is your responsibility to review them periodically.",
      ],
    },
    {
      id: "services",
      number: "02",
      title: "Use of Services",
      icon: "tji-layers",
      content: [
        "Gekko grants you a limited, non-exclusive, non-transferable, and revocable license to access and use our services strictly in accordance with these Terms. You agree not to reproduce, duplicate, copy, sell, resell, or exploit any portion of our services without our express written permission.",
        "You are responsible for maintaining the confidentiality of any account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account.",
      ],
    },
    {
      id: "intellectual-property",
      number: "03",
      title: "Intellectual Property",
      icon: "tji-star",
      content: [
        "All content on this website, including but not limited to text, graphics, logos, images, audio clips, digital downloads, data compilations, and software, is the property of Gekko or its content suppliers and is protected by applicable intellectual property laws.",
        "Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of Gekko. Any unauthorized use of our intellectual property is strictly prohibited.",
      ],
    },
    {
      id: "limitations",
      number: "04",
      title: "Limitations of Liability",
      icon: "tji-shield",
      content: [
        "To the fullest extent permitted by applicable law, Gekko shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of our services.",
        "Our total liability to you for any claims arising out of or relating to these terms or your use of our services shall not exceed the amount paid by you to Gekko in the twelve (12) months preceding the claim.",
      ],
    },
    {
      id: "termination",
      number: "05",
      title: "Termination",
      icon: "tji-close",
      content: [
        "We may terminate or suspend your access to our services immediately, without prior notice or liability, for any reason, including without limitation if you breach these Terms and Conditions.",
        "Upon termination, your right to use our services will immediately cease. All provisions of these Terms which by their nature should survive termination shall survive, including ownership provisions, warranty disclaimers, and limitations of liability.",
      ],
    },
    {
      id: "governing-law",
      number: "06",
      title: "Governing Law",
      icon: "tji-balance",
      content: [
        "These Terms and Conditions shall be governed by and construed in accordance with applicable laws, without regard to its conflict of law provisions. Any disputes arising under these terms shall be resolved through binding arbitration in accordance with our dispute resolution policy.",
        "If any provision of these Terms is found to be unenforceable or invalid, that provision will be limited or eliminated to the minimum extent necessary so that these Terms will otherwise remain in full force and effect.",
      ],
    },
  ];

  useEffect(() => {
    // Read progress tracker
    const handleScroll = () => {
      const section = document.querySelector(".tj-terms-section");
      if (!section) return;
      const { top, height } = section.getBoundingClientRect();
      const windowH = window.innerHeight;
      const scrolled = Math.max(0, -top);
      const total = height - windowH;
      setReadProgress(Math.min(100, (scrolled / total) * 100));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Intersection observer for active section + reveal animations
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
      { threshold: 0.15, rootMargin: "-80px 0px -20% 0px" },
    );

    document
      .querySelectorAll(".terms-item, .terms-contact-block")
      .forEach((el) => {
        observer.observe(el);
      });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="tj-terms-section section-space">
      {/* Reading progress bar */}
      <div className="terms-progress-bar">
        <div
          className="terms-progress-fill"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <div className="container">
        {/* Page Header */}
        <div className="row">
          <div className="col-12">
            <div className="sec-heading text-center">
              <span className="sub-title wow fadeInUp" data-wow-delay="0.3s">
                Terms & Conditions
              </span>
              <div className="desc terms-desc-animate">
                <p>
                  Please read these terms carefully before using our services.
                  By continuing to use Gekko, you acknowledge and agree to these
                  terms and conditions in full.
                </p>
              </div>
              <p className="terms-meta">
                Last Updated: <strong>{lastUpdated}</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Sticky sidebar nav + content */}
        <div className="row rg-30">
          {/* Sidebar nav */}
          <div className="col-lg-3 d-none d-lg-block">
            <div className="terms-sidebar">
              <p className="sidebar-label">Contents</p>
              <ul className="sidebar-nav">
                {sections.map(({ id, number, title }) => (
                  <li key={id} className={activeSection === id ? "active" : ""}>
                    <button onClick={() => scrollTo(id)} type="button">
                      <span className="sidebar-num">{number}</span>
                      <span className="sidebar-text">{title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Main content */}
          <div className="col-lg-8 offset-lg-1">
            <div className="terms-content-wrapper">
              {sections.map(({ id, number, title, content }, i) => (
                <div
                  key={id}
                  className="terms-item"
                  id={id}
                  ref={(el) => (sectionRefs.current[id] = el)}
                  style={{ "--item-index": i }}
                >
                  <div className="terms-item-header">
                    <div className="terms-number-badge">
                      <span>{number}</span>
                    </div>
                    <h4 className="terms-title">{title}</h4>
                  </div>
                  <div className="terms-item-body">
                    {content.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                  <div className="terms-item-line" />
                </div>
              ))}

              {/* Contact Block */}
              <div className="terms-contact-block">
                <div className="terms-contact-glow" />
                <div className="contact-icon">
                  <i className="tji-email"></i>
                </div>
                <div className="terms-contact-content">
                  <h5>Have questions about our Terms?</h5>
                  <p>
                    If you have any questions or concerns regarding these Terms
                    and Conditions, please don&apos;t hesitate to reach out to
                    our legal team.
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

export default TermsConditions;
