"use client";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import { useState } from "react";
import ServiceDropdownContact from "@/components/shared/Inputs/ServiceDropdownContact";

const SERVICES = [
  { value: "", label: "Choose an option" },
  { value: "CRM Management", label: "CRM Management" },
  { value: "Lead Management", label: "Lead Management" },
  { value: "Workflow Automation", label: "Workflow Automation" },
  { value: "Project Management", label: "Project Management" },
  { value: "Customer Support", label: "Customer Support" },
  { value: "Team Collaboration", label: "Team Collaboration" },
  { value: "Reporting & Insights", label: "Reporting & Insights" },
  { value: "Other", label: "Other" },
];

const Contact5 = () => {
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
    <section className="tj-contact-area section-bottom-space">
      <div className="container">
        <div className="row rg-50">
          {/* <!-- contact form --> */}
          <div className="col-lg-6">
            <div
              className="contact-form-one style-2 wow fadeInUp"
              data-wow-delay="0.1s"
            >
              <h3 className="title text-anim">
                Feel free to <span>get in touch</span> or visit our location.
              </h3>

              {/* ── Success state ── */}
              {status === "success" ? (
                <div
                  style={{
                    padding: "32px 24px",
                    textAlign: "center",
                    background: "#f0fdf4",
                    border: "1px solid #bbf7d0",
                    borderRadius: "8px",
                  }}
                >
                  <p
                    style={{
                      fontWeight: 600,
                      color: "#16a34a",
                      fontSize: 18,
                      marginBottom: 8,
                    }}
                  >
                    Message sent!
                  </p>
                  <p
                    style={{ color: "#4b5563", fontSize: 14, marginBottom: 16 }}
                  >
                    Thanks for reaching out. We'll get back to you as soon as
                    possible.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    style={{
                      fontSize: 13,
                      color: "#2563eb",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      textDecoration: "underline",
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
                        <ServiceDropdownContact
                          value={form.service}
                          onChange={(val) =>
                            setForm((prev) => ({ ...prev, service: val }))
                          }
                          disabled={status === "loading"}
                          dark={false}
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
                      <ButtonPrimary
                        text={
                          status === "loading" ? "Sending…" : "Send message"
                        }
                        type="submit"
                        disabled={status === "loading"}
                      />
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* <!-- contact map --> */}
          <div className="col-lg-6">
            <div className="google-map wow fadeInUp" data-wow-delay="0.3s">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126734.82811297826!2d79.80587666376286!3d6.954538528084117!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25994f3a165e7%3A0x427dd1a924d51775!2sActiv8%20Asia%20PVT%20LTD!5e0!3m2!1sen!2slk!4v1779961605040!5m2!1sen!2slk"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact5;
