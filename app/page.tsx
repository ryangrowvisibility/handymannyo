"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const PHOTO =
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAH-XXlQQhjBDShlLZhYi40dZo5omsiWeG7MjzrMxy0YDY_EnWWmBcv4q73r8NBuVfAZsVIm1EFDnprdheU4KZ5mi1IfW_-PTFvbdbwOhU5pxOwdKBymIpJi-R1LoIo_2QmbHLdnywyk5fyj=w408-h306-k-no";

const SERVICES = [
  {
    n: "01",
    title: "Bathroom Remodeling",
    desc: "Full gut renovations to tile refresh. Manny delivers immaculate results, stays on budget, and finishes fast.",
  },
  {
    n: "02",
    title: "Emergency Repairs",
    desc: "Tenant issues don't wait for Monday. Manny picks up the phone and gets there — weekends included.",
  },
  {
    n: "03",
    title: "Rental Property Maintenance",
    desc: "Turnover repairs, appliance fixes, general upkeep. Landlords trust Manny to keep units rent-ready.",
  },
  {
    n: "04",
    title: "Interior Renovation",
    desc: "Drywall, doors, trim, flooring — Manny handles the jobs that make a room feel finished.",
  },
  {
    n: "05",
    title: "General Home Repairs",
    desc: "Anything around the house. If it's broken or worn out, Manny has fixed one before.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Came in over the weekend and worked through to make sure the tenant was taken care of quickly. Outstanding workmanship — I use Manny for all my rental properties.",
    context: "Rental Property Maintenance · Stanislaus County",
  },
  {
    quote:
      "The bathroom remodel looked fantastic, was completed fast, and stayed within my budget. Highly recommend and I will definitely use him again.",
    context: "Full Bathroom Remodel · Keyes",
  },
  {
    quote:
      "100% recommend-worthy communication, strong eye for detail, and deep experience. You can tell he takes pride in the work.",
    context: "Bathroom Renovation · Keyes",
  },
];

export default function HandyMannyO() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navBg = scrolled ? "oklch(0.98 0.004 192)" : "transparent";
  const navShadow = scrolled ? "0 1px 0 oklch(0.90 0.006 192)" : "none";
  const navTextColor = scrolled ? "oklch(0.22 0.018 205)" : "oklch(0.96 0.004 185)";

  return (
    <>
      <a
        href="#main-content"
        style={{
          position: "absolute",
          left: "-9999px",
          top: "auto",
          width: "1px",
          height: "1px",
          overflow: "hidden",
        }}
        className="focus:left-4 focus:top-4 focus:w-auto focus:h-auto focus:overflow-visible focus:z-[9999] focus:px-4 focus:py-2 focus:bg-[oklch(0.74_0.14_88)] focus:text-[oklch(0.15_0.015_205)] focus:rounded-sm focus:font-medium focus:fixed"
      >
        Skip to main content
      </a>

      {/* Nav */}
      <nav
        aria-label="Main navigation"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          backgroundColor: navBg,
          boxShadow: navShadow,
          transition: "background-color 280ms ease, box-shadow 280ms ease",
        }}
      >
        <div
          style={{
            maxWidth: "72rem",
            margin: "0 auto",
            padding: "0 1.5rem",
            height: "4rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-wix-display), sans-serif",
              fontWeight: 700,
              fontSize: "1.1rem",
              color: navTextColor,
              letterSpacing: "-0.01em",
              transition: "color 280ms ease",
            }}
          >
            HandyMannyO
          </span>

          <div style={{ display: "flex", alignItems: "center", gap: "2rem" }} className="hidden md:flex">
            {["Services", "Reviews", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                style={{
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  color: scrolled ? "oklch(0.42 0.018 205)" : "oklch(0.82 0.010 185)",
                  textDecoration: "none",
                  transition: "color 150ms ease",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = "oklch(0.74 0.14 88)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = scrolled
                    ? "oklch(0.42 0.018 205)"
                    : "oklch(0.82 0.010 185)")
                }
              >
                {item}
              </a>
            ))}
            <a
              href="tel:+12095591303"
              style={{
                fontSize: "0.875rem",
                fontWeight: 700,
                backgroundColor: "oklch(0.74 0.14 88)",
                color: "oklch(0.15 0.015 205)",
                padding: "0.5rem 1.125rem",
                borderRadius: "2px",
                textDecoration: "none",
                transition: "background-color 150ms ease, transform 150ms ease",
                display: "inline-block",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.backgroundColor = "oklch(0.68 0.14 88)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.backgroundColor = "oklch(0.74 0.14 88)")
              }
              onMouseDown={(e) =>
                ((e.currentTarget as HTMLElement).style.transform = "scale(0.97)")
              }
              onMouseUp={(e) => ((e.currentTarget as HTMLElement).style.transform = "scale(1)")}
            >
              (209) 559-1303
            </a>
          </div>

          <button
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "0.5rem",
              color: navTextColor,
              transition: "color 280ms ease",
            }}
            className="md:hidden"
          >
            {menuOpen ? (
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                <path d="M5 5l12 12M5 17L17 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                <path d="M3 7h16M3 11h16M3 15h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>

        {menuOpen && (
          <div
            style={{
              backgroundColor: "oklch(0.98 0.004 192)",
              borderTop: "1px solid oklch(0.90 0.006 192)",
              padding: "1rem 1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
            className="md:hidden"
          >
            {["Services", "Reviews", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontSize: "0.9rem",
                  fontWeight: 500,
                  color: "oklch(0.38 0.018 205)",
                  textDecoration: "none",
                }}
              >
                {item}
              </a>
            ))}
            <a
              href="tel:+12095591303"
              style={{
                fontSize: "0.9rem",
                fontWeight: 700,
                color: "oklch(0.74 0.14 88)",
                textDecoration: "none",
              }}
            >
              (209) 559-1303
            </a>
          </div>
        )}
      </nav>

      <main id="main-content">
        {/* ── Hero ── */}
        <section
          aria-labelledby="hero-heading"
          style={{
            position: "relative",
            minHeight: "100dvh",
            backgroundColor: "oklch(0.30 0.085 185)",
            display: "flex",
            alignItems: "center",
            overflow: "hidden",
          }}
        >
          {/* Ghost "7" */}
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              right: "-4%",
              top: "50%",
              transform: "translateY(-50%)",
              fontFamily: "var(--font-wix-display), sans-serif",
              fontWeight: 800,
              lineHeight: 1,
              color: "oklch(0.38 0.085 185)",
              userSelect: "none",
              pointerEvents: "none",
              fontSize: "clamp(280px, 45vw, 600px)",
              letterSpacing: "-0.05em",
            }}
          >
            7
          </span>

          <div
            style={{
              position: "relative",
              zIndex: 10,
              maxWidth: "72rem",
              margin: "0 auto",
              padding: "6rem 1.5rem 4rem",
              width: "100%",
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "3rem",
              alignItems: "center",
            }}
            className="lg:hero-2col"
          >
            {/* Left: text */}
            <div style={{ maxWidth: "40rem" }}>
              <div
                className="afu ad1"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  marginBottom: "1.5rem",
                  padding: "0.375rem 0.875rem",
                  backgroundColor: "oklch(0.38 0.085 185)",
                  borderRadius: "2px",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    backgroundColor: "oklch(0.74 0.14 88)",
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    color: "oklch(0.78 0.018 185)",
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                  }}
                >
                  Keyes, CA · 7 Five-Star Reviews
                </span>
              </div>

              <h1
                id="hero-heading"
                className="afu ad2"
                style={{
                  fontFamily: "var(--font-wix-display), sans-serif",
                  fontSize: "clamp(2.5rem, 5.5vw, 4.2rem)",
                  fontWeight: 800,
                  lineHeight: 1.06,
                  color: "oklch(0.97 0.004 185)",
                  marginBottom: "1.25rem",
                  letterSpacing: "-0.03em",
                }}
              >
                Bathroom remodels<br />
                <span style={{ color: "oklch(0.74 0.14 88)" }}>done right.</span>
                <br />
                Weekends too.
              </h1>

              <p
                className="afu ad3"
                style={{
                  fontSize: "1.05rem",
                  lineHeight: 1.65,
                  color: "oklch(0.72 0.018 185)",
                  marginBottom: "2rem",
                  maxWidth: "34rem",
                }}
              >
                Manny delivers immaculate bathroom renovations, handles emergency repairs, and is
                available all week — including weekends. Homeowners and landlords across Stanislaus
                County trust him to get it done.
              </p>

              <div
                className="afu ad4"
                style={{ display: "flex", flexWrap: "wrap", gap: "0.875rem" }}
              >
                <a
                  href="tel:+12095591303"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    backgroundColor: "oklch(0.74 0.14 88)",
                    color: "oklch(0.15 0.015 205)",
                    fontWeight: 700,
                    fontSize: "0.95rem",
                    padding: "0.875rem 1.75rem",
                    borderRadius: "2px",
                    textDecoration: "none",
                    transition: "background-color 150ms ease, transform 150ms ease",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.backgroundColor = "oklch(0.68 0.14 88)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.backgroundColor = "oklch(0.74 0.14 88)")
                  }
                  onMouseDown={(e) =>
                    ((e.currentTarget as HTMLElement).style.transform = "scale(0.97)")
                  }
                  onMouseUp={(e) =>
                    ((e.currentTarget as HTMLElement).style.transform = "scale(1)")
                  }
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M2 3a1 1 0 011-1h2.5a1 1 0 01.95.684l.65 1.94a1 1 0 01-.23 1.01L5.55 6.9A8 8 0 009.1 10.45l1.265-1.27a1 1 0 011.01-.23l1.94.65A1 1 0 0114 10.5V13a1 1 0 01-1 1C5.935 14 2 10.065 2 5.5V3z"
                      fill="currentColor"
                    />
                  </svg>
                  Call (209) 559-1303
                </a>
                <a
                  href="#services"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid oklch(0.50 0.045 185)",
                    color: "oklch(0.85 0.010 185)",
                    fontWeight: 500,
                    fontSize: "0.95rem",
                    padding: "0.875rem 1.75rem",
                    borderRadius: "2px",
                    textDecoration: "none",
                    transition: "border-color 150ms ease, color 150ms ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "oklch(0.74 0.14 88)";
                    (e.currentTarget as HTMLElement).style.color = "oklch(0.74 0.14 88)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "oklch(0.50 0.045 185)";
                    (e.currentTarget as HTMLElement).style.color = "oklch(0.85 0.010 185)";
                  }}
                >
                  See services
                </a>
              </div>
            </div>

            {/* Right: photo */}
            <div
              style={{
                position: "relative",
                borderRadius: "3px",
                overflow: "hidden",
                aspectRatio: "4 / 3",
              }}
              className="hidden lg:block"
              aria-hidden="true"
            >
              <Image
                src={PHOTO}
                alt="HandyMannyO bathroom remodel result"
                fill
                style={{ objectFit: "cover" }}
                sizes="40vw"
                priority
              />
              {/* Gold overlay caption */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: "1rem 1.25rem",
                  background: "linear-gradient(to top, oklch(0.20 0.070 185 / 0.85), transparent)",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    width="13"
                    height="13"
                    viewBox="0 0 13 13"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M6.5 1L7.9 4.8H12L8.7 7.2L9.9 11L6.5 8.7L3.1 11L4.3 7.2L1 4.8H5.1z"
                      fill="oklch(0.74 0.14 88)"
                    />
                  </svg>
                ))}
                <span
                  style={{
                    fontSize: "0.75rem",
                    color: "oklch(0.90 0.008 185)",
                    fontWeight: 500,
                    marginLeft: "0.25rem",
                  }}
                >
                  7 five-star reviews
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Stats bar ── */}
        <div
          role="region"
          aria-label="Key stats"
          style={{
            backgroundColor: "oklch(0.36 0.085 185)",
            padding: "1.125rem 1.5rem",
          }}
        >
          <div
            style={{
              maxWidth: "72rem",
              margin: "0 auto",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "0.5rem 2.5rem",
            }}
          >
            {[
              { value: "7", label: "Five-Star Reviews" },
              { value: "5.0★", label: "Google Rating" },
              { value: "24/7", label: "Weekday Availability" },
              { value: "Weekend", label: "Service Available" },
              { value: "Free", label: "Estimates" },
            ].map((s) => (
              <div
                key={s.label}
                style={{ textAlign: "center" }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-wix-display), sans-serif",
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    color: "oklch(0.74 0.14 88)",
                    marginRight: "0.4rem",
                  }}
                >
                  {s.value}
                </span>
                <span
                  style={{
                    fontSize: "0.78rem",
                    color: "oklch(0.75 0.018 185)",
                  }}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Services ── */}
        <section
          id="services"
          aria-labelledby="services-heading"
          style={{
            padding: "5rem 1.5rem",
            backgroundColor: "oklch(0.98 0.004 192)",
          }}
        >
          <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
            <p
              style={{
                fontSize: "0.7rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                color: "oklch(0.74 0.14 88)",
                marginBottom: "0.75rem",
              }}
            >
              What Manny Does
            </p>
            <h2
              id="services-heading"
              style={{
                fontFamily: "var(--font-wix-display), sans-serif",
                fontSize: "clamp(1.9rem, 4vw, 2.8rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                color: "oklch(0.18 0.018 205)",
                letterSpacing: "-0.025em",
                marginBottom: "3rem",
              }}
            >
              Every job,<br />
              <span style={{ color: "oklch(0.36 0.085 185)" }}>done with care.</span>
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "1px",
                backgroundColor: "oklch(0.88 0.006 192)",
                borderRadius: "4px",
                overflow: "hidden",
              }}
            >
              {SERVICES.map((s) => (
                <div
                  key={s.n}
                  style={{
                    padding: "1.75rem",
                    backgroundColor: "oklch(0.98 0.004 192)",
                    transition: "background-color 200ms ease",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.backgroundColor =
                      "oklch(0.95 0.006 192)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.backgroundColor =
                      "oklch(0.98 0.004 192)")
                  }
                >
                  <p
                    style={{
                      fontFamily: "monospace",
                      fontSize: "0.7rem",
                      color: "oklch(0.74 0.14 88)",
                      marginBottom: "0.625rem",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {s.n}
                  </p>
                  <h3
                    style={{
                      fontFamily: "var(--font-wix-display), sans-serif",
                      fontWeight: 700,
                      fontSize: "1.05rem",
                      color: "oklch(0.18 0.018 205)",
                      marginBottom: "0.5rem",
                      lineHeight: 1.3,
                    }}
                  >
                    {s.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "oklch(0.45 0.015 205)",
                      lineHeight: 1.6,
                    }}
                  >
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Who we serve ── */}
        <section
          aria-labelledby="who-heading"
          style={{
            padding: "5rem 1.5rem",
            backgroundColor: "oklch(0.30 0.085 185)",
          }}
        >
          <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
            <p
              style={{
                fontSize: "0.7rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                color: "oklch(0.74 0.14 88)",
                marginBottom: "0.75rem",
              }}
            >
              Who We Serve
            </p>
            <h2
              id="who-heading"
              style={{
                fontFamily: "var(--font-wix-display), sans-serif",
                fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                color: "oklch(0.97 0.004 185)",
                marginBottom: "3rem",
                letterSpacing: "-0.025em",
              }}
            >
              Homeowners and landlords.<br />
              <span style={{ color: "oklch(0.72 0.018 185)", fontWeight: 500 }}>
                Manny serves both.
              </span>
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "1.5rem",
              }}
            >
              {[
                {
                  label: "Homeowners",
                  desc: "Bathroom renovations, general repairs, and upgrades. Manny brings the same attention to detail whether it's a full remodel or a small fix.",
                  features: ["Bathroom remodels", "Interior renovation", "General repairs"],
                },
                {
                  label: "Landlords & Property Managers",
                  desc: "Turnover work, tenant emergencies, ongoing maintenance. Manny understands that rental units need fast turnaround and reliable service.",
                  features: ["Weekend availability", "Emergency response", "Turnover repairs"],
                },
              ].map((card) => (
                <div
                  key={card.label}
                  style={{
                    padding: "2rem",
                    backgroundColor: "oklch(0.38 0.085 185)",
                    borderRadius: "3px",
                  }}
                >
                  <h3
                    style={{
                      fontFamily: "var(--font-wix-display), sans-serif",
                      fontWeight: 700,
                      fontSize: "1.15rem",
                      color: "oklch(0.74 0.14 88)",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {card.label}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.88rem",
                      lineHeight: 1.65,
                      color: "oklch(0.72 0.018 185)",
                      marginBottom: "1.25rem",
                    }}
                  >
                    {card.desc}
                  </p>
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: 0,
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.5rem",
                    }}
                  >
                    {card.features.map((f) => (
                      <li
                        key={f}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.5rem",
                          fontSize: "0.82rem",
                          color: "oklch(0.82 0.012 185)",
                          fontWeight: 500,
                        }}
                      >
                        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                          <circle cx="6.5" cy="6.5" r="5.5" stroke="oklch(0.74 0.14 88)" strokeWidth="1.2" />
                          <path d="M4.5 6.5l1.5 1.5 2.5-2.5" stroke="oklch(0.74 0.14 88)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Reviews ── */}
        <section
          id="reviews"
          aria-labelledby="reviews-heading"
          style={{
            padding: "5rem 1.5rem",
            backgroundColor: "oklch(0.98 0.004 192)",
          }}
        >
          <div style={{ maxWidth: "72rem", margin: "0 auto" }}>
            <p
              style={{
                fontSize: "0.7rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                color: "oklch(0.74 0.14 88)",
                marginBottom: "0.75rem",
              }}
            >
              What Customers Say
            </p>
            <h2
              id="reviews-heading"
              style={{
                fontFamily: "var(--font-wix-display), sans-serif",
                fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                color: "oklch(0.18 0.018 205)",
                letterSpacing: "-0.025em",
                marginBottom: "3rem",
              }}
            >
              7 reviews. All 5 stars.
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
                gap: "1.25rem",
              }}
            >
              {TESTIMONIALS.map((t, i) => (
                <figure
                  key={i}
                  style={{
                    margin: 0,
                    padding: "1.75rem",
                    backgroundColor: "oklch(0.94 0.006 192)",
                    borderRadius: "3px",
                  }}
                >
                  <div
                    style={{ display: "flex", gap: "3px", marginBottom: "1rem" }}
                    aria-label="5 out of 5 stars"
                  >
                    {[...Array(5)].map((_, j) => (
                      <svg
                        key={j}
                        width="13"
                        height="13"
                        viewBox="0 0 13 13"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M6.5 1L7.9 4.8H12L8.7 7.2L9.9 11L6.5 8.7L3.1 11L4.3 7.2L1 4.8H5.1z"
                          fill="oklch(0.74 0.14 88)"
                        />
                      </svg>
                    ))}
                  </div>
                  <blockquote
                    style={{
                      margin: 0,
                      fontSize: "0.9rem",
                      lineHeight: 1.65,
                      color: "oklch(0.28 0.018 205)",
                      fontStyle: "italic",
                      fontFamily: "var(--font-wix-text), sans-serif",
                      marginBottom: "0.875rem",
                    }}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: "oklch(0.55 0.015 205)",
                    }}
                  >
                    {t.context}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ── Contact ── */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          style={{
            padding: "5rem 1.5rem",
            backgroundColor: "oklch(0.24 0.080 185)",
          }}
        >
          <div
            style={{
              maxWidth: "72rem",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
              gap: "4rem",
            }}
          >
            <div>
              <p
                style={{
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.14em",
                  color: "oklch(0.74 0.14 88)",
                  marginBottom: "1rem",
                }}
              >
                Get in Touch
              </p>
              <h2
                id="contact-heading"
                style={{
                  fontFamily: "var(--font-wix-display), sans-serif",
                  fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)",
                  fontWeight: 800,
                  lineHeight: 1.1,
                  color: "oklch(0.97 0.004 185)",
                  marginBottom: "1.25rem",
                  letterSpacing: "-0.025em",
                }}
              >
                Ready to get<br />started?
              </h2>
              <p
                style={{
                  fontSize: "0.95rem",
                  lineHeight: 1.65,
                  color: "oklch(0.68 0.018 185)",
                  marginBottom: "2rem",
                }}
              >
                Call Manny directly. He&apos;s available all week and picks up fast — especially for
                emergencies.
              </p>
              <a
                href="tel:+12095591303"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  fontSize: "1rem",
                  fontWeight: 700,
                  color: "oklch(0.74 0.14 88)",
                  textDecoration: "none",
                  transition: "opacity 150ms ease",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.8")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M3 4a1 1 0 011-1h3a1 1 0 01.95.684l.8 2.4a1 1 0 01-.23 1.01L7.1 8.4A10 10 0 0011.6 12.9l1.306-1.42a1 1 0 011.01-.23l2.4.8A1 1 0 0117 13v3a1 1 0 01-1 1C8.56 17 3 11.44 3 4z"
                    fill="currentColor"
                  />
                </svg>
                (209) 559-1303
              </a>
            </div>

            <div>
              <h3
                style={{
                  fontFamily: "var(--font-wix-display), sans-serif",
                  fontWeight: 700,
                  fontSize: "1rem",
                  color: "oklch(0.78 0.018 185)",
                  marginBottom: "1rem",
                }}
              >
                Hours
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {[
                  { day: "Monday – Friday", hours: "Open 24 hours" },
                  { day: "Saturday", hours: "Until midnight" },
                  { day: "Sunday", hours: "Closed" },
                ].map((r) => (
                  <div
                    key={r.day}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "0.625rem 0",
                      borderBottom: "1px solid oklch(0.32 0.075 185)",
                      fontSize: "0.875rem",
                      color: "oklch(0.62 0.018 185)",
                    }}
                  >
                    <span>{r.day}</span>
                    <span
                      style={{
                        color:
                          r.hours === "Open 24 hours"
                            ? "oklch(0.74 0.14 88)"
                            : "oklch(0.62 0.018 185)",
                        fontWeight: r.hours === "Open 24 hours" ? 600 : 400,
                      }}
                    >
                      {r.hours}
                    </span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: "2rem" }}>
                <h3
                  style={{
                    fontFamily: "var(--font-wix-display), sans-serif",
                    fontWeight: 700,
                    fontSize: "1rem",
                    color: "oklch(0.78 0.018 185)",
                    marginBottom: "0.5rem",
                  }}
                >
                  Service Area
                </h3>
                <p style={{ fontSize: "0.875rem", color: "oklch(0.62 0.018 185)", lineHeight: 1.6 }}>
                  Keyes, CA · Stanislaus County<br />and surrounding communities
                </p>
              </div>
              <div style={{ marginTop: "1.5rem" }}>
                <h3
                  style={{
                    fontFamily: "var(--font-wix-display), sans-serif",
                    fontWeight: 700,
                    fontSize: "1rem",
                    color: "oklch(0.78 0.018 185)",
                    marginBottom: "0.5rem",
                  }}
                >
                  Location
                </h3>
                <p style={{ fontSize: "0.875rem", color: "oklch(0.62 0.018 185)" }}>
                  5617 10th St, Keyes, CA 95328
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer
        style={{
          backgroundColor: "oklch(0.18 0.065 185)",
          padding: "1.75rem 1.5rem",
        }}
      >
        <div
          style={{
            maxWidth: "72rem",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <p style={{ fontSize: "0.8rem", color: "oklch(0.40 0.018 185)" }}>
            © 2024 HandyMannyO · Keyes, CA
          </p>
          <p style={{ fontSize: "0.8rem", color: "oklch(0.40 0.018 185)" }}>
            Handyman services · Bathroom remodels · Emergency repairs
          </p>
        </div>
      </footer>
    </>
  );
}
