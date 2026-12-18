"use client";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ServiceDropdownFooter from "@/components/shared/Inputs/ServiceDropdownFooter";

const Footer6 = () => {
  const pathname = usePathname();

  const [form, setForm] = useState({
    name: "",
    email: "",
    tel: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.tel) return;
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Something went wrong.");
      setStatus("success");
      setForm({ name: "", email: "", tel: "", service: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message);
    }
  };

  return (
    <footer className="tj-footer-area h6-footer">
      {/* <!-- footer content --> */}
      <div className="h6-footer-top fix">
        <div className="container">
          <div className="row rg-60 g-0">
            <div className="col-xl-6 col-lg-6">
              <div className="footer-widget h6-footer-widget">
                <div className="h6-footer-widget-top">
                  <h2 className="h6-footer-widget-title">
                    Let's <span>connect</span> and collaborate
                  </h2>
                  <div className="h6-footer-widget-btn">
                    <ButtonPrimary
                      text={"Get started now"}
                      url={"/contact"}
                      className={"white-btn"}
                    />
                  </div>
                </div>
                <div className="footer-contact-infos">
                  <div className="infos-left">
                    <div className="infos-item">
                      <span>Sri Lanka</span>
                      <p
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        <i className="fa-solid fa-map-location-dot"></i>
                        <Link
                          href="https://maps.app.goo.gl/zZ2tDRuwPj2y5daQ7"
                          target="_blank"
                        >
                          No 11, Castle Lane, Colombo 04, Sri Lanka
                        </Link>
                      </p>
                      <br />
                      <p
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        <i className="fa-solid fa-envelope"></i>
                        <Link href="mailto:info@goelv8.asia">
                          info@goelv8.asia
                        </Link>
                      </p>
                      <br />
                      <p
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        <i className="fa-solid fa-phone"></i>
                        <Link href="tel:+94112224181">+94 112 22 4181</Link>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-6 col-lg-6">
              <div className="footer-widget h6-footer-widget">
                <div className="contact-form-one">
                  <h4 className="title">
                    Feel free to get in touch or visit our location.
                  </h4>

                  {/* ── Success message ── */}
                  {status === "success" ? (
                    <div
                      style={{
                        padding: "24px",
                        textAlign: "center",
                        color: "#16a34a",
                        background: "#f0fdf4",
                        borderRadius: "8px",
                        border: "1px solid #bbf7d0",
                      }}
                    >
                      <p style={{ fontWeight: 600, marginBottom: 4 }}>
                        Message sent!
                      </p>
                      <p style={{ fontSize: 14, color: "#4b5563" }}>
                        We'll get back to you as soon as possible.
                      </p>
                      <button
                        onClick={() => setStatus("idle")}
                        style={{
                          marginTop: 12,
                          fontSize: 13,
                          color: "#2563eb",
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                        }}
                      >
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit}>
                      <div className="row">
                        <div className="col-sm-6">
                          <div className="form-input">
                            <input
                              type="text"
                              name="name"
                              placeholder="Full name*"
                              required
                              value={form.name}
                              onChange={handleChange}
                              disabled={status === "loading"}
                            />
                          </div>
                        </div>
                        <div className="col-sm-6">
                          <div className="form-input">
                            <input
                              type="email"
                              name="email"
                              placeholder="Email address*"
                              required
                              value={form.email}
                              onChange={handleChange}
                              disabled={status === "loading"}
                            />
                          </div>
                        </div>
                        <div className="col-sm-6">
                          <div className="form-input">
                            <input
                              type="tel"
                              name="tel"
                              placeholder="Phone number*"
                              required
                              value={form.tel}
                              onChange={handleChange}
                              disabled={status === "loading"}
                            />
                          </div>
                        </div>
                        <div className="col-sm-6">
                          <div className="form-input">
                            <ServiceDropdownFooter
                              value={form.service}
                              onChange={(val) =>
                                setForm((prev) => ({ ...prev, service: val }))
                              }
                              disabled={status === "loading"}
                              dark={true}
                            />
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="form-input input-textarea">
                            <textarea
                              name="message"
                              placeholder="Type message"
                              value={form.message}
                              onChange={handleChange}
                              disabled={status === "loading"}
                            />
                          </div>
                        </div>

                        {status === "error" && (
                          <div className="col-12">
                            <p
                              style={{
                                color: "#dc2626",
                                fontSize: 13,
                                marginBottom: 8,
                              }}
                            >
                              {errorMsg}
                            </p>
                          </div>
                        )}

                        <div className="submit-button">
                          <button
                            type="submit"
                            className="tj-submit-btn"
                            disabled={status === "loading"}
                          >
                            <span className="btn-text">
                              <span>
                                {status === "loading"
                                  ? "Sending…"
                                  : "Submit message"}
                              </span>
                            </span>
                            <span className="btn-icon">
                              <i className="tji-angle-right"></i>
                              <i className="tji-angle-right"></i>
                            </span>
                          </button>
                        </div>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* <!-- footer logo & menu --> */}
      <div className="h6-footer-middle">
        <div className="container">
          <div className="row rg-30 g-0 align-items-center">
            <div className="col-xxl-6 col-xl-5 col-lg-3">
              <div className="h6-footer-logo">
                <Link href="/" className="footer-logo">
                  <img src="/images/logos/gekko-primary-logo.png" alt="logo" />
                </Link>
              </div>
            </div>
            <div className="col-xxl-6 col-xl-7 col-lg-9">
              <div className="footer-widget h6-footer-menu">
                <ul>
                  <li>
                    <Link href="/">Home</Link>
                  </li>
                  <li>
                    <Link href="/about">About us</Link>
                  </li>
                  <li>
                    <Link href="/contact">Contact</Link>
                  </li>
                  <li>
                    <Link href="/#pricing">Pricing</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-copyright-area">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="copyright-content-area">
                <div className="copyright-text">
                  <p>
                    © 2026 <Link href="/"> Gekko </Link> All right reserved.
                  </p>
                </div>
                <div className="copyright-socails">
                  <ul>
                    <li>
                      <Link href="https://www.facebook.com/">
                        <i className="fa-brands fa-facebook-f"></i>
                      </Link>
                    </li>
                    <li>
                      <Link href="https://www.instagram.com/">
                        <i className="fa-brands fa-instagram"></i>
                      </Link>
                    </li>
                    <li>
                      <Link href="https://x.com/">
                        <i className="fa-brands fa-twitter"></i>
                      </Link>
                    </li>
                    <li>
                      <Link href="https://www.linkedin.com/">
                        <i className="fa-brands fa-linkedin-in"></i>
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="copyright-menu">
                  <ul>
                    <li
                      className={pathname === "/privacy-policy" ? "active" : ""}
                    >
                      <Link href="/privacy-policy">Policy & privacy</Link>
                    </li>
                    <li
                      className={
                        pathname === "/terms-conditions" ? "active" : ""
                      }
                    >
                      <Link href="/terms-conditions">Terms & conditions</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* <!-- start: back to top --> */}
      <Link className="backtop" href="#">
        <i className="tji-arrow-up"></i>
      </Link>
      {/* <!-- end: back to top --> */}
    </footer>
  );
};

export default Footer6;
