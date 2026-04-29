"use client";

import React from "react";
import Link from "next/link";

const Footer = (): JSX.Element => {
  return (
    <footer className="iet-footer-wrap">
      <div className="iet-footer-glass">
        {/* ── Main grid ── */}
        <div className="iet-footer-grid">
          {/* Column 1 — Insights */}
          <div className="iet-footer-col">
            <h3 className="iet-footer-col-heading">Insights</h3>
            <Link href="/insights/aboutiet" className="iet-footer-link">
              About IET
            </Link>
            <Link href="/insights/message" className="iet-footer-link">
              TPO's Message
            </Link>
            <Link href="/insights/recruiters" className="iet-footer-link">
              Past Recruiters
            </Link>
          </div>

          {/* Column 2 — For Recruiters */}
          <div className="iet-footer-col">
            <h3 className="iet-footer-col-heading">For Recruiters</h3>
            <Link href="/recruiters/procedure" className="iet-footer-link">
              Procedure
            </Link>
            <Link href="/recruiters/invitation" className="iet-footer-link">
              Invitation
            </Link>
            <Link href="/recruiters/contactform" className="iet-footer-link">
              Company Contact Form
            </Link>
            <Link href="/recruiters/demographic" className="iet-footer-link">
              Statistics
            </Link>
          </div>

          {/* Column 3 — For Students */}
          <div className="iet-footer-col">
            <h3 className="iet-footer-col-heading">For Students</h3>
            <Link href="/students/policy" className="iet-footer-link">
              Placement Policy
            </Link>
            <Link href="/students/internship" className="iet-footer-link">
              Internship Guidelines
            </Link>
            <Link href="/downloads" className="iet-footer-link">
              Downloads
            </Link>
          </div>

          {/* Column 4 — Address card */}
          <div className="iet-footer-col iet-footer-card">
            <h3 className="iet-footer-col-heading">
              Training &amp; Placement Office
            </h3>
            <p className="iet-footer-address">
              Lecture Theatre Building,
              <br />
              Institute of Engineering and Technology,
              <br />
              Lucknow – 226021
            </p>

            <a
              href="mailto:placement@ietlucknow.ac.in"
              className="iet-footer-contact-line"
            >
              {/* Mail icon */}
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M2 7l10 7 10-7" />
              </svg>
              placement@ietlucknow.ac.in
            </a>

            <hr className="iet-footer-divider" />

            <div className="iet-footer-officer">
              <span className="iet-footer-contact-label">Officer Incharge</span>
              <p className="iet-footer-officer-name">Dr. Arun Kumar Tiwari</p>
              <a
                href="mailto:aruntiwari@ietlucknow.ac.in"
                className="iet-footer-contact-line"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M2 7l10 7 10-7" />
                </svg>
                aruntiwari@ietlucknow.ac.in
              </a>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="iet-footer-bottom">
          {/* Social icons */}
          <div className="iet-footer-socials">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="iet-footer-social-link"
            >
              {/* Facebook */}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              className="iet-footer-social-link"
            >
              {/* X / Twitter */}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="iet-footer-social-link"
            >
              {/* LinkedIn */}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>

          <p className="iet-footer-copy">
            &copy; 2026 Institute of Engineering &amp; Technology, Lucknow. All
            Rights Reserved.
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="iet-footer-top"
          >
            Go to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
