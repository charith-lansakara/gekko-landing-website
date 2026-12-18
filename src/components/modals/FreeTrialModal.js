"use client";
import { useState, useRef, useEffect } from "react";

/* ─── Country dial codes ─────────────────────────────────────────────────── */
const DIAL_CODES = [
  { code: "AF", dial: "+93", name: "Afghanistan", flag: "🇦🇫" },
  { code: "AL", dial: "+355", name: "Albania", flag: "🇦🇱" },
  { code: "DZ", dial: "+213", name: "Algeria", flag: "🇩🇿" },
  { code: "AD", dial: "+376", name: "Andorra", flag: "🇦🇩" },
  { code: "AO", dial: "+244", name: "Angola", flag: "🇦🇴" },
  { code: "AG", dial: "+1", name: "Antigua & Barbuda", flag: "🇦🇬" },
  { code: "AR", dial: "+54", name: "Argentina", flag: "🇦🇷" },
  { code: "AM", dial: "+374", name: "Armenia", flag: "🇦🇲" },
  { code: "AU", dial: "+61", name: "Australia", flag: "🇦🇺" },
  { code: "AT", dial: "+43", name: "Austria", flag: "🇦🇹" },
  { code: "AZ", dial: "+994", name: "Azerbaijan", flag: "🇦🇿" },
  { code: "BH", dial: "+973", name: "Bahrain", flag: "🇧🇭" },
  { code: "BD", dial: "+880", name: "Bangladesh", flag: "🇧🇩" },
  { code: "BY", dial: "+375", name: "Belarus", flag: "🇧🇾" },
  { code: "BE", dial: "+32", name: "Belgium", flag: "🇧🇪" },
  { code: "BZ", dial: "+501", name: "Belize", flag: "🇧🇿" },
  { code: "BJ", dial: "+229", name: "Benin", flag: "🇧🇯" },
  { code: "BT", dial: "+975", name: "Bhutan", flag: "🇧🇹" },
  { code: "BO", dial: "+591", name: "Bolivia", flag: "🇧🇴" },
  { code: "BA", dial: "+387", name: "Bosnia & Herzegovina", flag: "🇧🇦" },
  { code: "BW", dial: "+267", name: "Botswana", flag: "🇧🇼" },
  { code: "BR", dial: "+55", name: "Brazil", flag: "🇧🇷" },
  { code: "BN", dial: "+673", name: "Brunei", flag: "🇧🇳" },
  { code: "BG", dial: "+359", name: "Bulgaria", flag: "🇧🇬" },
  { code: "BF", dial: "+226", name: "Burkina Faso", flag: "🇧🇫" },
  { code: "BI", dial: "+257", name: "Burundi", flag: "🇧🇮" },
  { code: "KH", dial: "+855", name: "Cambodia", flag: "🇰🇭" },
  { code: "CM", dial: "+237", name: "Cameroon", flag: "🇨🇲" },
  { code: "CA", dial: "+1", name: "Canada", flag: "🇨🇦" },
  { code: "CV", dial: "+238", name: "Cape Verde", flag: "🇨🇻" },
  { code: "CF", dial: "+236", name: "Central African Republic", flag: "🇨🇫" },
  { code: "TD", dial: "+235", name: "Chad", flag: "🇹🇩" },
  { code: "CL", dial: "+56", name: "Chile", flag: "🇨🇱" },
  { code: "CN", dial: "+86", name: "China", flag: "🇨🇳" },
  { code: "CO", dial: "+57", name: "Colombia", flag: "🇨🇴" },
  { code: "CG", dial: "+242", name: "Congo - Brazzaville", flag: "🇨🇬" },
  { code: "CD", dial: "+243", name: "Congo - Kinshasa", flag: "🇨🇩" },
  { code: "CR", dial: "+506", name: "Costa Rica", flag: "🇨🇷" },
  { code: "HR", dial: "+385", name: "Croatia", flag: "🇭🇷" },
  { code: "CU", dial: "+53", name: "Cuba", flag: "🇨🇺" },
  { code: "CY", dial: "+357", name: "Cyprus", flag: "🇨🇾" },
  { code: "CZ", dial: "+420", name: "Czechia", flag: "🇨🇿" },
  { code: "DK", dial: "+45", name: "Denmark", flag: "🇩🇰" },
  { code: "DJ", dial: "+253", name: "Djibouti", flag: "🇩🇯" },
  { code: "DO", dial: "+1", name: "Dominican Republic", flag: "🇩🇴" },
  { code: "EC", dial: "+593", name: "Ecuador", flag: "🇪🇨" },
  { code: "EG", dial: "+20", name: "Egypt", flag: "🇪🇬" },
  { code: "SV", dial: "+503", name: "El Salvador", flag: "🇸🇻" },
  { code: "GQ", dial: "+240", name: "Equatorial Guinea", flag: "🇬🇶" },
  { code: "ER", dial: "+291", name: "Eritrea", flag: "🇪🇷" },
  { code: "EE", dial: "+372", name: "Estonia", flag: "🇪🇪" },
  { code: "SZ", dial: "+268", name: "Eswatini", flag: "🇸🇿" },
  { code: "ET", dial: "+251", name: "Ethiopia", flag: "🇪🇹" },
  { code: "FJ", dial: "+679", name: "Fiji", flag: "🇫🇯" },
  { code: "FI", dial: "+358", name: "Finland", flag: "🇫🇮" },
  { code: "FR", dial: "+33", name: "France", flag: "🇫🇷" },
  { code: "GA", dial: "+241", name: "Gabon", flag: "🇬🇦" },
  { code: "GM", dial: "+220", name: "Gambia", flag: "🇬🇲" },
  { code: "GE", dial: "+995", name: "Georgia", flag: "🇬🇪" },
  { code: "DE", dial: "+49", name: "Germany", flag: "🇩🇪" },
  { code: "GH", dial: "+233", name: "Ghana", flag: "🇬🇭" },
  { code: "GR", dial: "+30", name: "Greece", flag: "🇬🇷" },
  { code: "GT", dial: "+502", name: "Guatemala", flag: "🇬🇹" },
  { code: "GN", dial: "+224", name: "Guinea", flag: "🇬🇳" },
  { code: "GY", dial: "+592", name: "Guyana", flag: "🇬🇾" },
  { code: "HT", dial: "+509", name: "Haiti", flag: "🇭🇹" },
  { code: "HN", dial: "+504", name: "Honduras", flag: "🇭🇳" },
  { code: "HK", dial: "+852", name: "Hong Kong", flag: "🇭🇰" },
  { code: "HU", dial: "+36", name: "Hungary", flag: "🇭🇺" },
  { code: "IS", dial: "+354", name: "Iceland", flag: "🇮🇸" },
  { code: "IN", dial: "+91", name: "India", flag: "🇮🇳" },
  { code: "ID", dial: "+62", name: "Indonesia", flag: "🇮🇩" },
  { code: "IR", dial: "+98", name: "Iran", flag: "🇮🇷" },
  { code: "IQ", dial: "+964", name: "Iraq", flag: "🇮🇶" },
  { code: "IE", dial: "+353", name: "Ireland", flag: "🇮🇪" },
  { code: "IL", dial: "+972", name: "Israel", flag: "🇮🇱" },
  { code: "IT", dial: "+39", name: "Italy", flag: "🇮🇹" },
  { code: "JP", dial: "+81", name: "Japan", flag: "🇯🇵" },
  { code: "JO", dial: "+962", name: "Jordan", flag: "🇯🇴" },
  { code: "KZ", dial: "+7", name: "Kazakhstan", flag: "🇰🇿" },
  { code: "KE", dial: "+254", name: "Kenya", flag: "🇰🇪" },
  { code: "KW", dial: "+965", name: "Kuwait", flag: "🇰🇼" },
  { code: "KG", dial: "+996", name: "Kyrgyzstan", flag: "🇰🇬" },
  { code: "LA", dial: "+856", name: "Laos", flag: "🇱🇦" },
  { code: "LV", dial: "+371", name: "Latvia", flag: "🇱🇻" },
  { code: "LB", dial: "+961", name: "Lebanon", flag: "🇱🇧" },
  { code: "LS", dial: "+266", name: "Lesotho", flag: "🇱🇸" },
  { code: "LR", dial: "+231", name: "Liberia", flag: "🇱🇷" },
  { code: "LY", dial: "+218", name: "Libya", flag: "🇱🇾" },
  { code: "LI", dial: "+423", name: "Liechtenstein", flag: "🇱🇮" },
  { code: "LT", dial: "+370", name: "Lithuania", flag: "🇱🇹" },
  { code: "LU", dial: "+352", name: "Luxembourg", flag: "🇱🇺" },
  { code: "MG", dial: "+261", name: "Madagascar", flag: "🇲🇬" },
  { code: "MW", dial: "+265", name: "Malawi", flag: "🇲🇼" },
  { code: "MY", dial: "+60", name: "Malaysia", flag: "🇲🇾" },
  { code: "MV", dial: "+960", name: "Maldives", flag: "🇲🇻" },
  { code: "ML", dial: "+223", name: "Mali", flag: "🇲🇱" },
  { code: "MT", dial: "+356", name: "Malta", flag: "🇲🇹" },
  { code: "MR", dial: "+222", name: "Mauritania", flag: "🇲🇷" },
  { code: "MU", dial: "+230", name: "Mauritius", flag: "🇲🇺" },
  { code: "MX", dial: "+52", name: "Mexico", flag: "🇲🇽" },
  { code: "MD", dial: "+373", name: "Moldova", flag: "🇲🇩" },
  { code: "MC", dial: "+377", name: "Monaco", flag: "🇲🇨" },
  { code: "MN", dial: "+976", name: "Mongolia", flag: "🇲🇳" },
  { code: "ME", dial: "+382", name: "Montenegro", flag: "🇲🇪" },
  { code: "MA", dial: "+212", name: "Morocco", flag: "🇲🇦" },
  { code: "MZ", dial: "+258", name: "Mozambique", flag: "🇲🇿" },
  { code: "MM", dial: "+95", name: "Myanmar", flag: "🇲🇲" },
  { code: "NA", dial: "+264", name: "Namibia", flag: "🇳🇦" },
  { code: "NP", dial: "+977", name: "Nepal", flag: "🇳🇵" },
  { code: "NL", dial: "+31", name: "Netherlands", flag: "🇳🇱" },
  { code: "NZ", dial: "+64", name: "New Zealand", flag: "🇳🇿" },
  { code: "NI", dial: "+505", name: "Nicaragua", flag: "🇳🇮" },
  { code: "NE", dial: "+227", name: "Niger", flag: "🇳🇪" },
  { code: "NG", dial: "+234", name: "Nigeria", flag: "🇳🇬" },
  { code: "NO", dial: "+47", name: "Norway", flag: "🇳🇴" },
  { code: "OM", dial: "+968", name: "Oman", flag: "🇴🇲" },
  { code: "PK", dial: "+92", name: "Pakistan", flag: "🇵🇰" },
  { code: "PS", dial: "+970", name: "Palestinian Territories", flag: "🇵🇸" },
  { code: "PA", dial: "+507", name: "Panama", flag: "🇵🇦" },
  { code: "PG", dial: "+675", name: "Papua New Guinea", flag: "🇵🇬" },
  { code: "PY", dial: "+595", name: "Paraguay", flag: "🇵🇾" },
  { code: "PE", dial: "+51", name: "Peru", flag: "🇵🇪" },
  { code: "PH", dial: "+63", name: "Philippines", flag: "🇵🇭" },
  { code: "PL", dial: "+48", name: "Poland", flag: "🇵🇱" },
  { code: "PT", dial: "+351", name: "Portugal", flag: "🇵🇹" },
  { code: "QA", dial: "+974", name: "Qatar", flag: "🇶🇦" },
  { code: "RO", dial: "+40", name: "Romania", flag: "🇷🇴" },
  { code: "RU", dial: "+7", name: "Russia", flag: "🇷🇺" },
  { code: "RW", dial: "+250", name: "Rwanda", flag: "🇷🇼" },
  { code: "SA", dial: "+966", name: "Saudi Arabia", flag: "🇸🇦" },
  { code: "SN", dial: "+221", name: "Senegal", flag: "🇸🇳" },
  { code: "RS", dial: "+381", name: "Serbia", flag: "🇷🇸" },
  { code: "SC", dial: "+248", name: "Seychelles", flag: "🇸🇨" },
  { code: "SL", dial: "+232", name: "Sierra Leone", flag: "🇸🇱" },
  { code: "SG", dial: "+65", name: "Singapore", flag: "🇸🇬" },
  { code: "SK", dial: "+421", name: "Slovakia", flag: "🇸🇰" },
  { code: "SI", dial: "+386", name: "Slovenia", flag: "🇸🇮" },
  { code: "SO", dial: "+252", name: "Somalia", flag: "🇸🇴" },
  { code: "ZA", dial: "+27", name: "South Africa", flag: "🇿🇦" },
  { code: "KR", dial: "+82", name: "South Korea", flag: "🇰🇷" },
  { code: "SS", dial: "+211", name: "South Sudan", flag: "🇸🇸" },
  { code: "ES", dial: "+34", name: "Spain", flag: "🇪🇸" },
  { code: "LK", dial: "+94", name: "Sri Lanka", flag: "🇱🇰" },
  { code: "SD", dial: "+249", name: "Sudan", flag: "🇸🇩" },
  { code: "SR", dial: "+597", name: "Suriname", flag: "🇸🇷" },
  { code: "SE", dial: "+46", name: "Sweden", flag: "🇸🇪" },
  { code: "CH", dial: "+41", name: "Switzerland", flag: "🇨🇭" },
  { code: "SY", dial: "+963", name: "Syria", flag: "🇸🇾" },
  { code: "TW", dial: "+886", name: "Taiwan", flag: "🇹🇼" },
  { code: "TJ", dial: "+992", name: "Tajikistan", flag: "🇹🇯" },
  { code: "TZ", dial: "+255", name: "Tanzania", flag: "🇹🇿" },
  { code: "TH", dial: "+66", name: "Thailand", flag: "🇹🇭" },
  { code: "TL", dial: "+670", name: "Timor-Leste", flag: "🇹🇱" },
  { code: "TG", dial: "+228", name: "Togo", flag: "🇹🇬" },
  { code: "TO", dial: "+676", name: "Tonga", flag: "🇹🇴" },
  { code: "TT", dial: "+1", name: "Trinidad & Tobago", flag: "🇹🇹" },
  { code: "TN", dial: "+216", name: "Tunisia", flag: "🇹🇳" },
  { code: "TR", dial: "+90", name: "Türkiye", flag: "🇹🇷" },
  { code: "TM", dial: "+993", name: "Turkmenistan", flag: "🇹🇲" },
  { code: "UG", dial: "+256", name: "Uganda", flag: "🇺🇬" },
  { code: "UA", dial: "+380", name: "Ukraine", flag: "🇺🇦" },
  { code: "AE", dial: "+971", name: "United Arab Emirates", flag: "🇦🇪" },
  { code: "GB", dial: "+44", name: "United Kingdom", flag: "🇬🇧" },
  { code: "US", dial: "+1", name: "United States", flag: "🇺🇸" },
  { code: "UY", dial: "+598", name: "Uruguay", flag: "🇺🇾" },
  { code: "UZ", dial: "+998", name: "Uzbekistan", flag: "🇺🇿" },
  { code: "VU", dial: "+678", name: "Vanuatu", flag: "🇻🇺" },
  { code: "VE", dial: "+58", name: "Venezuela", flag: "🇻🇪" },
  { code: "VN", dial: "+84", name: "Vietnam", flag: "🇻🇳" },
  { code: "YE", dial: "+967", name: "Yemen", flag: "🇾🇪" },
  { code: "ZM", dial: "+260", name: "Zambia", flag: "🇿🇲" },
  { code: "ZW", dial: "+263", name: "Zimbabwe", flag: "🇿🇼" },
];

/* ─── Eye icons ─────────────────────────────────────────────────────────── */
const EyeIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
const EyeOffIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

/* ─── Component ─────────────────────────────────────────────────────────── */
export default function FreeTrialModal({ isOpen, onClose }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    dialCode: "+94",
    dialFlag: "🇱🇰",
    dialName: "Sri Lanka",
    phone: "",
    password: "",
    company: "",
    companyCode: "",
  });
  const [showPass, setShowPass] = useState(false);
  const [dialOpen, setDialOpen] = useState(false);
  const [dialSearch, setDialSearch] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");
  const [errors, setErrors] = useState({});
  const dialRef = useRef(null);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Close dial dropdown on outside click
  useEffect(() => {
    if (!dialOpen) return;
    const handler = (e) => {
      if (dialRef.current && !dialRef.current.contains(e.target)) {
        setDialOpen(false);
        setDialSearch("");
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [dialOpen]);

  if (!isOpen) return null;

  const filteredDial = DIAL_CODES.filter(
    (c) =>
      c.name.toLowerCase().includes(dialSearch.toLowerCase()) ||
      c.dial.includes(dialSearch),
  );

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const selectDial = (c) => {
    setForm((prev) => ({
      ...prev,
      dialCode: c.dial,
      dialFlag: c.flag,
      dialName: c.name,
    }));
    setDialOpen(false);
    setDialSearch("");
  };

  const validate = () => {
    const errs = {};
    if (!form.firstName.trim()) errs.firstName = "Required";
    if (!form.lastName.trim()) errs.lastName = "Required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Valid email required";
    if (!form.phone.trim()) errs.phone = "Required";
    if (!form.password.trim()) errs.password = "Required";
    if (form.password.length > 0 && form.password.length < 8)
      errs.password = "Minimum 8 characters";
    if (!form.company.trim()) errs.company = "Required";
    if (!form.companyCode.trim()) errs.companyCode = "Required";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/free-trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          fullPhone: `${form.dialCode} ${form.phone}`,
          country: form.dialName,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Something went wrong.");
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message);
    }
  };

  const handleClose = () => {
    setStatus("idle");
    setErrorMsg("");
    setErrors({});
    setDialOpen(false);
    setDialSearch("");
    setShowPass(false);
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      dialCode: "+94",
      dialFlag: "🇱🇰",
      dialName: "Sri Lanka",
      phone: "",
      password: "",
      company: "",
      companyCode: "",
    });
    onClose();
  };

  return (
    <div className="ft_overlay" onClick={handleClose}>
      <div
        className="ft_box"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {/* ── Header ── */}
        <div className="ft_head">
          <button className="ft_close" onClick={handleClose} aria-label="Close">
            ✕
          </button>
          <h2 className="ft_title">Sign Up</h2>
          <p className="ft_sub">
            Start your free trial — no credit card required.
          </p>
        </div>

        {/* ── Success state ── */}
        {status === "success" ? (
          <div className="ft_success">
            <div className="ft_check_wrap">
              <svg
                width="34"
                height="34"
                viewBox="0 0 34 34"
                fill="none"
                stroke="#fff"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="7,17 13,23 27,11" />
              </svg>
            </div>
            <h2>Request Received!</h2>
            <p>
              Thank you, <strong>{form.firstName}</strong>! Your free trial
              request has been submitted successfully.
              <br />
              <br />
              Our team will contact you shortly with your{" "}
              <strong>demo account credentials</strong>.
            </p>
            <button className="ft_done_btn" onClick={handleClose}>
              Done
            </button>
          </div>
        ) : (
          /* ── Form ── */
          <div className="ft_body">
            <form onSubmit={handleSubmit} noValidate>
              <div className="ft_row">
                <div className="ft_group">
                  <label className="ft_label">
                    <span className="ft_req">*</span> First Name
                  </label>
                  <input
                    name="firstName"
                    type="text"
                    placeholder="Enter first name"
                    className={`ft_input${errors.firstName ? " ft_invalid" : ""}`}
                    value={form.firstName}
                    onChange={handleChange}
                    disabled={status === "loading"}
                  />
                  {errors.firstName && (
                    <span className="ft_err">{errors.firstName}</span>
                  )}
                </div>
                <div className="ft_group">
                  <label className="ft_label">
                    <span className="ft_req">*</span> Last Name
                  </label>
                  <input
                    name="lastName"
                    type="text"
                    placeholder="Enter last name"
                    className={`ft_input${errors.lastName ? " ft_invalid" : ""}`}
                    value={form.lastName}
                    onChange={handleChange}
                    disabled={status === "loading"}
                  />
                  {errors.lastName && (
                    <span className="ft_err">{errors.lastName}</span>
                  )}
                </div>
              </div>

              <div className="ft_group">
                <label className="ft_label">
                  <span className="ft_req">*</span> Email
                </label>
                <input
                  name="email"
                  type="email"
                  placeholder="Enter email address"
                  className={`ft_input${errors.email ? " ft_invalid" : ""}`}
                  value={form.email}
                  onChange={handleChange}
                  disabled={status === "loading"}
                />
                {errors.email && <span className="ft_err">{errors.email}</span>}
              </div>

              <div className="ft_group">
                <label className="ft_label">
                  <span className="ft_req">*</span> Contact Number
                </label>
                <div className="ft_dial_wrap" ref={dialRef}>
                  <div
                    className={`ft_phone_row${errors.phone ? " ft_invalid" : ""}`}
                  >
                    <button
                      type="button"
                      className="ft_dial_btn"
                      onClick={() => {
                        setDialOpen((o) => !o);
                        setDialSearch("");
                      }}
                      disabled={status === "loading"}
                    >
                      <span className="ft_dial_flag">{form.dialFlag}</span>
                      <span className="ft_dial_code">{form.dialCode}</span>
                      <span
                        className={`ft_dial_arrow${dialOpen ? " open" : ""}`}
                      >
                        ▼
                      </span>
                    </button>
                    <input
                      type="tel"
                      name="phone"
                      className="ft_phone_input"
                      placeholder="Enter contact number"
                      value={form.phone}
                      onChange={handleChange}
                      disabled={status === "loading"}
                    />
                  </div>
                  {dialOpen && (
                    <div className="ft_dial_dropdown">
                      <input
                        className="ft_dial_search"
                        placeholder="Search country or code..."
                        value={dialSearch}
                        onChange={(e) => setDialSearch(e.target.value)}
                        autoFocus
                        onClick={(e) => e.stopPropagation()}
                      />
                      <div className="ft_dial_list">
                        {filteredDial.length === 0 ? (
                          <div className="ft_dial_empty">No results found</div>
                        ) : (
                          filteredDial.map((c) => (
                            <div
                              key={c.code}
                              className={`ft_dial_item${form.dialCode === c.dial && form.dialName === c.name ? " active" : ""}`}
                              onClick={() => selectDial(c)}
                            >
                              <span className="ft_dial_item_flag">
                                {c.flag}
                              </span>
                              <span className="ft_dial_item_name">
                                {c.name}
                              </span>
                              <span className="ft_dial_item_code">
                                {c.dial}
                              </span>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>
                {errors.phone && <span className="ft_err">{errors.phone}</span>}
              </div>

              <div className="ft_row">
                <div className="ft_group">
                  <label className="ft_label">
                    <span className="ft_req">*</span> Company Name
                  </label>
                  <input
                    name="company"
                    type="text"
                    placeholder="Enter company name"
                    className={`ft_input${errors.company ? " ft_invalid" : ""}`}
                    value={form.company}
                    onChange={handleChange}
                    disabled={status === "loading"}
                  />
                  {errors.company && (
                    <span className="ft_err">{errors.company}</span>
                  )}
                </div>
                <div className="ft_group">
                  <label className="ft_label">
                    <span className="ft_req">*</span> Company Code
                  </label>
                  <input
                    name="companyCode"
                    type="text"
                    placeholder="ex: ABC"
                    className={`ft_input${errors.companyCode ? " ft_invalid" : ""}`}
                    value={form.companyCode}
                    onChange={handleChange}
                    disabled={status === "loading"}
                  />
                  {errors.companyCode && (
                    <span className="ft_err">{errors.companyCode}</span>
                  )}
                </div>
              </div>

              <div className="ft_group">
                <label className="ft_label">
                  <span className="ft_req">*</span> Preferred Demo Password
                </label>
                <div className="ft_pass_wrap">
                  <input
                    name="password"
                    type={showPass ? "text" : "password"}
                    placeholder="Enter your preferred trial password"
                    className={`ft_input${errors.password ? " ft_invalid" : ""}`}
                    value={form.password}
                    onChange={handleChange}
                    disabled={status === "loading"}
                  />
                  <button
                    type="button"
                    className="ft_eye_btn"
                    onClick={() => setShowPass((v) => !v)}
                    aria-label={showPass ? "Hide password" : "Show password"}
                  >
                    {showPass ? <EyeOffIcon /> : <EyeIcon />}
                  </button>
                </div>
                {errors.password && (
                  <span className="ft_err">{errors.password}</span>
                )}
              </div>

              {status === "error" && (
                <p className="ft_global_err">{errorMsg}</p>
              )}

              <button
                type="submit"
                className="ft_submit"
                disabled={status === "loading"}
              >
                {status === "loading" ? "Submitting…" : "Sign Up"}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
