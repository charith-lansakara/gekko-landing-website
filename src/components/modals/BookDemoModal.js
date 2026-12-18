"use client";
import { getCalApi } from "@calcom/embed-react";
import { useEffect, useState } from "react";

// ← Replace with your actual Cal.com link
const CAL_LINK = "admin-dk32fw/30min";

export default function BookDemoModal({ isOpen, onClose }) {
  const [calLoaded, setCalLoaded] = useState(false);

  // Initialise Cal.com UI once
  useEffect(() => {
    getCalApi().then((cal) => {
      cal("ui", {
        theme: "light",
        hideEventTypeDetails: false,
        layout: "month_view",
        cssVarsPerTheme: {
          light: {
            "cal-brand": "#00c951",
            "cal-brand-emphasis": "#051229",
            "cal-brand-text": "#ffffff",
          },
        },
      });
      setCalLoaded(true);
    });
  }, []);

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
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="cal-overlay"
      onClick={(e) => {
        if (e.target.classList.contains("cal-overlay")) onClose();
      }}
    >
      <div
        className="cal-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Book a demo"
      >
        {/* ── Header ── */}
        <div className="cal-header">
          <div className="cal-header-brand">
            <div className="cal-header-icon">
              <i className="tji-calendar"></i>
            </div>
            <div>
              <div className="cal-header-title">Gekko</div>
              <div className="cal-header-sub">Schedule a demo session</div>
            </div>
          </div>
          <button
            className="cal-close-btn"
            onClick={onClose}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {/* ── Hero ── */}
        <div className="cal-hero">
          <div className="cal-hero-circle1"></div>
          <div className="cal-hero-circle2"></div>
          <div className="cal-hero-ring">
            <div className="cal-hero-inner">
              {/* Gecko lizard SVG — fits Gekko branding */}
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </div>
          </div>
          <p className="cal-hero-title">See Gekko in action</p>
          <p className="cal-hero-sub">
            A personal walkthrough tailored
            <br />
            to your business operations.
          </p>
          <svg
            className="cal-hero-wave"
            viewBox="0 0 480 36"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,36 C80,10 160,0 240,18 C320,36 400,28 480,12 L480,36 Z"
              fill="#ffffff"
            />
          </svg>
        </div>

        {/* ── Body ── */}
        <div className="cal-body">
          {/* Info pills */}
          <div className="cal-info-strip">
            <div className="cal-info-pill">
              <i className="tji-clock"></i>
              <div>
                <div className="cal-pill-label">Duration</div>
                <div className="cal-pill-val">30 min</div>
              </div>
            </div>
            <div className="cal-info-pill">
              <i className="tji-video"></i>
              <div>
                <div className="cal-pill-label">Format</div>
                <div className="cal-pill-val">Video call</div>
              </div>
            </div>
            <div className="cal-info-pill">
              <i className="tji-users"></i>
              <div>
                <div className="cal-pill-label">With</div>
                <div className="cal-pill-val">Our team</div>
              </div>
            </div>
          </div>

          <div className="cal-divider"></div>

          <p className="cal-body-text">
            Pick a time that works for you. We'll walk you through how Gekko
            handles every stage of your business operations — from first contact
            to closing the deal.
          </p>

          {calLoaded ? (
            <button
              className="cal-trigger-btn"
              data-cal-link={CAL_LINK}
              data-cal-config='{"layout":"month_view"}'
            >
              Choose a time slot
            </button>
          ) : (
            <div className="cal-loading">
              <div className="cal-spinner"></div>
              <span>Loading scheduler…</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
