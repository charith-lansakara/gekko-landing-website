"use client";
import { useState, useRef, useEffect } from "react";

const SERVICES = [
  "CRM Management",
  "Lead Management",
  "Workflow Automation",
  "Project Management",
  "Customer Support",
  "Team Collaboration",
  "Reporting & Insights",
  "Other",
];

export default function ServiceDropdownContact({
  value,
  onChange,
  disabled,
  dark = false,
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const borderColor = dark ? "rgba(255,255,255,0.2)" : "#ccc";
  const textColor = dark ? "#ffffff" : "#364052";
  const placeholderColor = dark ? "#364052" : "#364052";
  const arrowColor = dark ? "rgba(255,255,255,0.4)" : "#ededed";
  const dropdownBg = dark ? "#1a2535" : "#fff";
  const dropdownBorder = dark ? "rgba(255,255,255,0.1)" : "#e5e7eb";
  const hoverBg = dark ? "rgba(255,255,255,0.07)" : "#e8e8e8";
  const activeBg = dark ? "rgba(99,202,141,0.15)" : "#eef6ff";
  const activeColor = dark ? "#63ca8d" : "#2563eb";

  return (
    <div ref={ref} style={{ position: "relative", width: "100%" }}>
      {/* Trigger */}
      <div
        onClick={() => !disabled && setOpen((o) => !o)}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `1px solid ${borderColor}`,
          padding: "10px 0",
          cursor: disabled ? "not-allowed" : "pointer",
          opacity: disabled ? 0.5 : 1,
          userSelect: "none",
        }}
      >
        <span
          style={{ fontSize: 15, color: value ? textColor : placeholderColor }}
        >
          {value || "Choose an option"}
        </span>
        <span
          style={{
            fontSize: 10,
            color: arrowColor,
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s",
            marginLeft: 8,
          }}
        >
          ▼
        </span>
      </div>

      {/* Dropdown list */}
      {open && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 4px)",
            left: 0,
            right: 0,
            background: dropdownBg,
            borderRadius: 8,
            boxShadow: dark
              ? "0 8px 32px rgba(0,0,0,0.5)"
              : "0 8px 24px rgba(0,0,0,0.12)",
            zIndex: 999,
            overflow: "hidden",
            border: `1px solid ${dropdownBorder}`,
          }}
        >
          {SERVICES.map((s) => (
            <div
              key={s}
              onClick={() => {
                onChange(s);
                setOpen(false);
              }}
              style={{
                padding: "10px 16px",
                fontSize: 14,
                cursor: "pointer",
                color: value === s ? activeColor : textColor,
                background: value === s ? activeBg : "transparent",
                transition: "background 0.15s",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
              onMouseEnter={(e) => {
                if (value !== s) e.currentTarget.style.background = hoverBg;
              }}
              onMouseLeave={(e) => {
                if (value !== s)
                  e.currentTarget.style.background = "transparent";
              }}
            >
              <span style={{ width: 14, fontSize: 11, flexShrink: 0 }}>
                {value === s ? "✓" : ""}
              </span>
              {s}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
