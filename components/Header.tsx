"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileInsightsOpen, setMobileInsightsOpen] = useState(false);
  const [mobileRecruiterOpen, setMobileRecruiterOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileInsightsOpen(false);
    setMobileRecruiterOpen(false);
  };

  return (
    <header id="top" className="navbar-container">
      <div className="navbar-pill">
        {/* ── Logo ── */}
        <Link href="/" className="nav-logo" onClick={closeMobileMenu}>
          <Image
            src="/images/logo.png"
            alt="IET Lucknow logo"
            width={80}
            height={80}
            className="logo-img"
            priority
          />
          <div className="logo-text">
            <span className="main-title">Training &amp; Placement Cell</span>
            <span className="sub-title">
              Institute of Engineering &amp; Technology, Lucknow
            </span>
          </div>
        </Link>

        {/* ── Desktop Nav ── */}
        <ul className="nav-links">
          <li className="nav-wrapper">
            <Link href="/tpc/aboutus" className="nav-item">
              About Us
            </Link>
          </li>

          {/* INSIGHTS dropdown */}
          <li className="nav-wrapper nav-has-dropdown">
            <button className="nav-item nav-btn">
              INSIGHTS
              <svg
                className="chevron-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                width="12"
                height="12"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <ul className="dropdown-menu">
              <li>
                <Link href="/insights/aboutiet" className="dropdown-item">
                  About IET
                </Link>
              </li>
              <li>
                <Link href="/insights/message" className="dropdown-item">
                  TPO's Message
                </Link>
              </li>
              <li>
                <Link href="/insights/recruiters" className="dropdown-item">
                  Past Recruiters
                </Link>
              </li>
            </ul>
          </li>

          {/* FOR RECRUITER dropdown */}
          <li className="nav-wrapper nav-has-dropdown">
            <button className="nav-item nav-btn">
              FOR RECRUITER
              <svg
                className="chevron-icon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                width="12"
                height="12"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <ul className="dropdown-menu dropdown-wide">
              <li>
                <Link href="/recruiters/invitation" className="dropdown-item">
                  Invitation
                </Link>
              </li>
              <li>
                <Link href="/recruiters/procedure" className="dropdown-item">
                  Procedure
                </Link>
              </li>
              <li>
                <Link href="/recruiters/contactform" className="dropdown-item">
                  Company Contact Form
                </Link>
              </li>
              <li>
                <Link href="/recruiters/demographic" className="dropdown-item">
                  Statistics
                </Link>
              </li>
              <li className="dropdown-divider-section">
                <span className="dropdown-section-label">Downloads</span>
                <a
                  href="/files/Placement_Brouchure_2025-26.pdf"
                  className="dropdown-item"
                >
                  Placement Brochure
                </a>
                <a
                  href="/files/JNF_IET_Lucknow_2025-26.docx"
                  className="dropdown-item"
                >
                  Job Notification Form
                </a>
                <a
                  href="/files/Company_Guidlines_21-22.pdf"
                  className="dropdown-item"
                >
                  Company Guidelines
                </a>
              </li>
            </ul>
          </li>

          <li className="nav-wrapper">
            <Link href="/gallery" className="nav-item">
              Gallery
            </Link>
          </li>

          <li className="nav-wrapper">
            <Link href="/downloads" className="nav-item">
              Downloads
            </Link>
          </li>
        </ul>

        {/* Contact Us button */}
        <div className="nav-action">
          <Link href="/tpc/contactus" className="contact-btn">
            Contact Us
          </Link>
        </div>

        {/* ── Mobile hamburger ── */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? (
            <svg
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              width="24"
              height="24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              width="24"
              height="24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* ── Mobile Menu Drawer ── */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <Link
            href="/tpc/aboutus"
            className="mobile-link"
            onClick={closeMobileMenu}
          >
            About Us
          </Link>

          {/* Mobile Insights accordion */}
          <div className="mobile-accordion">
            <button
              className="mobile-accordion-btn"
              onClick={() => setMobileInsightsOpen(!mobileInsightsOpen)}
            >
              INSIGHTS
              <span
                className={`mobile-chevron ${mobileInsightsOpen ? "open" : ""}`}
              >
                ▼
              </span>
            </button>
            {mobileInsightsOpen && (
              <div className="mobile-accordion-body">
                <Link
                  href="/insights/aboutiet"
                  className="mobile-sub-link"
                  onClick={closeMobileMenu}
                >
                  About IET
                </Link>
                <Link
                  href="/insights/message"
                  className="mobile-sub-link"
                  onClick={closeMobileMenu}
                >
                  TPO's Message
                </Link>
                <Link
                  href="/insights/recruiters"
                  className="mobile-sub-link"
                  onClick={closeMobileMenu}
                >
                  Past Recruiters
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Recruiter accordion */}
          <div className="mobile-accordion">
            <button
              className="mobile-accordion-btn"
              onClick={() => setMobileRecruiterOpen(!mobileRecruiterOpen)}
            >
              FOR RECRUITER
              <span
                className={`mobile-chevron ${mobileRecruiterOpen ? "open" : ""}`}
              >
                ▼
              </span>
            </button>
            {mobileRecruiterOpen && (
              <div className="mobile-accordion-body">
                <Link
                  href="/recruiters/invitation"
                  className="mobile-sub-link"
                  onClick={closeMobileMenu}
                >
                  Invitation
                </Link>
                <Link
                  href="/recruiters/procedure"
                  className="mobile-sub-link"
                  onClick={closeMobileMenu}
                >
                  Procedure
                </Link>
                <Link
                  href="/recruiters/contactform"
                  className="mobile-sub-link"
                  onClick={closeMobileMenu}
                >
                  Company Contact Form
                </Link>
                <Link
                  href="/recruiters/demographic"
                  className="mobile-sub-link"
                  onClick={closeMobileMenu}
                >
                  Statistics
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/gallery"
            className="mobile-link"
            onClick={closeMobileMenu}
          >
            Gallery
          </Link>
          <Link
            href="/downloads"
            className="mobile-link"
            onClick={closeMobileMenu}
          >
            Downloads
          </Link>
          <Link
            href="/tpc/contactus"
            className="mobile-contact-btn"
            onClick={closeMobileMenu}
          >
            Contact Us
          </Link>
        </div>
      )}
    </header>
  );
}
