import { useState, useEffect } from "react";

/* ─── PALETTE ─────────────────────────────────────────────────── */
const col = {
  primary: "#1aa87b",
  primaryDark: "#0f6e56",
  primaryLight: "#e3f5ee",
  primaryMid: "#c6ead9",
  navy: "#0a2e24",
  navyMid: "#0d3a2e",
  text: "#2a4a40",
  textMuted: "#4a7268",
  textLight: "#5a8077",
  border: "#c2dbd5",
  borderLight: "#d5ece5",
  bg: "#f7fbfa",
  white: "#ffffff",
  statBg: "#e3f5ee",
};

/* ─── KEYFRAMES / GLOBAL CSS ───────────────────────────────────── */
const KEYFRAMES = `
  @keyframes pulseDot   { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(.85)} }
  @keyframes floatUp    { 0%,100%{transform:translateY(0)}  50%{transform:translateY(-6px)} }
  @keyframes floatUp2   { 0%,100%{transform:translateY(0)}  50%{transform:translateY(-8px)} }
  @keyframes fadeSlideL { from{opacity:0;transform:translateX(-28px)} to{opacity:1;transform:translateX(0)} }
  @keyframes fadeSlideR { from{opacity:0;transform:translateX(28px)}  to{opacity:1;transform:translateX(0)} }
  @keyframes fadeUp     { from{opacity:0;transform:translateY(20px)}  to{opacity:1;transform:translateY(0)} }
  .cc-la { animation: fadeSlideL .7s cubic-bezier(.22,1,.36,1) both }
  .cc-ra { animation: fadeSlideR .75s cubic-bezier(.22,1,.36,1) both; animation-delay:.1s }
  .cc-a1 { animation: fadeUp .5s ease both; animation-delay:.05s }
  .cc-a2 { animation: fadeUp .6s ease both; animation-delay:.15s }
  .cc-a3 { animation: fadeUp .6s ease both; animation-delay:.25s }
  .cc-a4 { animation: fadeUp .6s ease both; animation-delay:.35s }
  .cc-a5 { animation: fadeUp .6s ease both; animation-delay:.45s }
  .cc-s1 { animation: floatUp  3.5s ease-in-out infinite }
  .cc-s2 { animation: floatUp2 4s   ease-in-out infinite; animation-delay:.8s }
  .trust-item { transition: transform .22s, box-shadow .22s; }
  .trust-item:hover { transform: translateY(-3px); box-shadow: 0 6px 20px rgba(10,46,36,.09) !important; }
  .svc-card { transition: transform .25s, box-shadow .25s, border-color .2s; }
  .svc-card:hover { transform: translateY(-5px) !important; box-shadow: 0 14px 40px rgba(10,46,36,.13) !important; }
  .svc-btn  { transition: background .2s, color .2s, border-color .2s; }
  .svc-btn:hover  { background: ${col.primary} !important; color: #fff !important; border-color: ${col.primary} !important; }
  @keyframes stepReveal { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
  @keyframes connectorGrow { from{width:0} to{width:100%} }
  @keyframes stepPulse { 0%,100%{box-shadow:0 0 0 0 rgba(26,168,123,0)} 50%{box-shadow:0 0 0 8px rgba(26,168,123,0.15)} }
  .hiw-step { transition: transform .25s, box-shadow .25s; }
  .hiw-step:hover { transform: translateY(-6px) !important; box-shadow: 0 16px 44px rgba(10,46,36,.13) !important; }
  .hiw-step.active .hiw-num { animation: stepPulse 2s ease-in-out infinite; }
  .hiw-cta-btn { transition: background .2s, transform .15s, box-shadow .2s; }
  .hiw-cta-btn:hover { background: ${col.primaryDark} !important; transform: translateY(-2px) !important; box-shadow: 0 8px 28px rgba(26,168,123,.38) !important; }
  .wwh-card { transition: transform .25s, box-shadow .25s, border-color .25s, background .25s; cursor: pointer; }
  .wwh-card:hover { transform: translateY(-6px) scale(1.01) !important; box-shadow: 0 18px 48px rgba(10,46,36,.14) !important; }
  .cc-input { outline: none; font-family: inherit; transition: border-color .2s, box-shadow .2s; }
  .cc-input:focus { border-color: ${col.primary} !important; box-shadow: 0 0 0 3px rgba(26,168,123,.15) !important; }
  .cc-select { outline: none; font-family: inherit; transition: border-color .2s, box-shadow .2s; appearance: none; -webkit-appearance: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%234a7268' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 14px center; background-size: 16px; padding-right: 40px !important; }
  .cc-select:focus { border-color: ${col.primary} !important; box-shadow: 0 0 0 3px rgba(26,168,123,.15) !important; }
  .form-submit { transition: background .2s, transform .15s, box-shadow .2s; }
  .form-submit:hover { background: ${col.primaryDark} !important; transform: translateY(-2px) !important; box-shadow: 0 8px 28px rgba(26,168,123,.35) !important; }
  @keyframes formSuccess { 0%{opacity:0;transform:scale(.92)} 100%{opacity:1;transform:scale(1)} }
  .form-success { animation: formSuccess .4s cubic-bezier(.22,1,.36,1) both; }
  /* Benefits */
  .ben-card { transition: transform .25s, box-shadow .25s, border-color .25s; }
  .ben-card:hover { transform: translateY(-5px) !important; box-shadow: 0 16px 44px rgba(10,46,36,.13) !important; border-color: ${col.primary} !important; }
  .ben-icon-wrap { transition: background .25s, box-shadow .25s; }
  .ben-card:hover .ben-icon-wrap { background: linear-gradient(135deg,${col.primary},${col.primaryDark}) !important; box-shadow: 0 6px 20px rgba(26,168,123,.35) !important; }
  .ben-card:hover .ben-icon-svg { filter: brightness(0) invert(1); }
  /* FAQ */
  .faq-item { transition: background .2s, border-color .2s, box-shadow .2s; }
  .faq-item:hover { border-color: ${col.primary} !important; }
  .faq-trigger { cursor: pointer; user-select: none; }
  .faq-chevron { transition: transform .3s cubic-bezier(.22,1,.36,1); }
  .faq-body { overflow: hidden; transition: max-height .35s cubic-bezier(.22,1,.36,1), opacity .3s ease; }
  /* Closing CTA */
  @keyframes ctaFloat { 0%,100%{transform:translateY(0) rotate(-1deg)} 50%{transform:translateY(-10px) rotate(1deg)} }
  @keyframes ctaFloat2{ 0%,100%{transform:translateY(0) rotate(2deg)}  50%{transform:translateY(-14px) rotate(-1deg)} }
  .cta-blob1 { animation: ctaFloat  6s ease-in-out infinite; }
  .cta-blob2 { animation: ctaFloat2 8s ease-in-out infinite; }
  .cta-main-btn { transition: background .2s, transform .18s, box-shadow .2s; }
  .cta-main-btn:hover { background: ${col.primaryDark} !important; transform: translateY(-3px) scale(1.02) !important; box-shadow: 0 16px 44px rgba(26,168,123,.45) !important; }
  .cta-sec-btn { transition: background .2s, color .2s, border-color .2s, transform .15s; }
  .cta-sec-btn:hover { background: rgba(255,255,255,0.15) !important; transform: translateY(-1px) !important; }
  /* Footer */
  .footer-link { transition: color .18s; cursor: pointer; }
  .footer-link:hover { color: ${col.primary} !important; }
  .footer-social { transition: background .2s, transform .15s; }
  .footer-social:hover { background: ${col.primary} !important; transform: translateY(-2px) !important; }
  /* Scroll reveal */
  .cc-reveal {
    opacity: 0;
    will-change: transform, opacity;
    transition:
      opacity .8s cubic-bezier(.22,1,.36,1),
      transform .8s cubic-bezier(.22,1,.36,1);
    transition-delay: var(--reveal-delay, 0ms);
  }
  .cc-reveal.is-visible { opacity: 1; transform: translate3d(0,0,0) scale(1); }
  .cc-reveal-up    { transform: translate3d(0,42px,0); }
  .cc-reveal-down  { transform: translate3d(0,-42px,0); }
  .cc-reveal-left  { transform: translate3d(-42px,0,0); }
  .cc-reveal-right { transform: translate3d(42px,0,0); }
  .cc-reveal-zoom  { transform: translate3d(0,26px,0) scale(.96); }
`;

/* ─── ICON HELPERS ─────────────────────────────────────────────── */
const Svg = ({ size, color, sw = "2.2", children, fill = "none" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={fill}
    stroke={color}
    strokeWidth={sw}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

const Icons = {
  Heart: ({ size = 16, color = col.primary }) => (
    <Svg size={size} color={color}>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </Svg>
  ),
  Shield: ({ size = 16, color = col.primary }) => (
    <Svg size={size} color={color}>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    </Svg>
  ),
  Users: ({ size = 16, color = col.primary }) => (
    <Svg size={size} color={color}>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </Svg>
  ),
  Check: ({ size = 16, color = col.primary }) => (
    <Svg size={size} color={color} sw="2.5">
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </Svg>
  ),
  Home: ({ size = 16, color = col.primary }) => (
    <Svg size={size} color={color}>
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </Svg>
  ),
  Phone: ({ size = 16, color = col.primary }) => (
    <Svg size={size} color={color}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 10 19.79 19.79 0 0 1 1.63 1.4 2 2 0 0 1 3.6 0h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 7.91a16 16 0 0 0 6 6l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </Svg>
  ),
  Arrow: ({ size = 16, color = "#fff" }) => (
    <Svg size={size} color={color} sw="2.5">
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </Svg>
  ),
  Star: ({ size = 16, color = "#f0a500" }) => (
    <Svg size={size} color="none" fill={color} sw="0">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </Svg>
  ),
  Lock: ({ size = 20, color = col.primary }) => (
    <Svg size={size} color={color}>
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </Svg>
  ),
  Activity: ({ size = 20, color = col.primary }) => (
    <Svg size={size} color={color}>
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </Svg>
  ),
  Map: ({ size = 20, color = col.primary }) => (
    <Svg size={size} color={color}>
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
      <line x1="9" y1="3" x2="9" y2="18" />
      <line x1="15" y1="6" x2="15" y2="21" />
    </Svg>
  ),
  Plus: ({ size = 20, color = col.primary }) => (
    <Svg size={size} color={color}>
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </Svg>
  ),
  Briefcase: ({ size = 20, color = col.primary }) => (
    <Svg size={size} color={color}>
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </Svg>
  ),
  StarLine: ({ size = 20, color = col.primary }) => (
    <Svg size={size} color={color}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </Svg>
  ),
};

/* ─── HOW IT WORKS DATA ────────────────────────────────────────── */
const HIW_STEPS = [
  {
    num: "01",
    title: "Tell Us About Your Needs",
    desc: "Share a little about yourself—your situation, goals, and what kind of support you're looking for. No forms, no jargon.",
    icon: ({ size = 28, color = col.primary }) => (
      <Svg size={size} color={color}>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <line x1="9" y1="10" x2="15" y2="10" />
        <line x1="9" y1="14" x2="13" y2="14" />
      </Svg>
    ),
    detail: "Free & confidential",
    detailIcon: "🔒",
  },
  {
    num: "02",
    title: "Choose the Right Service",
    desc: "We match you with the services that fit your needs—whether it's in-home care, nursing, coordination, or allied health.",
    icon: ({ size = 28, color = col.primary }) => (
      <Svg size={size} color={color}>
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
        <path d="M11 8v3l2 2" />
      </Svg>
    ),
    detail: "Personalised matching",
    detailIcon: "✦",
  },
  {
    num: "03",
    title: "Share Your Details",
    desc: "Provide the information we need to get started—securely and simply. We guide you through every step so nothing is missed.",
    icon: ({ size = 28, color = col.primary }) => (
      <Svg size={size} color={color}>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
        <path d="M16 11l2 2 4-4" />
      </Svg>
    ),
    detail: "Secure & private",
    detailIcon: "🛡",
  },
  {
    num: "04",
    title: "Get Support From Our Team",
    desc: "Your dedicated support worker or coordinator is assigned and your care journey begins—at your pace, on your terms.",
    icon: ({ size = 28, color = col.primary }) => (
      <Svg size={size} color={color}>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </Svg>
    ),
    detail: "Care starts within 48hrs",
    detailIcon: "⚡",
  },
];

/* ─── WHO WE HELP DATA ─────────────────────────────────────────── */
const WWH_CARDS = [
  {
    emoji: "🙋",
    tag: "Disability Support",
    title: "Individuals Seeking Disability Support",
    desc: "Living with a disability shouldn't limit what you can achieve. We connect you with NDIS-funded supports designed around your goals and daily life.",
    points: [
      "NDIS plan management",
      "Daily living support",
      "Community access",
    ],
    bg: "#e3f5ee",
    accent: col.primary,
    tagBg: "#c6ead9",
    tagColor: col.primaryDark,
  },
  {
    emoji: "👨‍👩‍👧",
    tag: "Family Care Guidance",
    title: "Families Looking for Care Guidance",
    desc: "Navigating care options for a loved one can feel overwhelming. Our team walks with you every step of the way, so you never have to figure it out alone.",
    points: [
      "Carer education & respite",
      "Family care coordination",
      "Aged & disability guidance",
    ],
    bg: "#e6f1fb",
    accent: "#185fa5",
    tagBg: "#b5d4f4",
    tagColor: "#0c447c",
  },
  {
    emoji: "🏠",
    tag: "In-Home & Nursing Care",
    title: "People Needing In-Home or Nursing Care",
    desc: "Whether you need help with everyday tasks or clinical nursing care at home, we bring professional, compassionate support directly to you.",
    points: [
      "Personal care & hygiene",
      "Wound care & medication",
      "Post-hospital recovery",
    ],
    bg: "#faeeda",
    accent: "#ba7517",
    tagBg: "#fac775",
    tagColor: "#633806",
  },
  {
    emoji: "🧭",
    tag: "Service Navigation",
    title: "Clients Needing Help Navigating Services",
    desc: "The care system can be complex and confusing. Our support coordinators cut through the paperwork and connect you with exactly what you need.",
    points: [
      "NDIS plan navigation",
      "Provider matching",
      "Ongoing coordination support",
    ],
    bg: "#fbeaf0",
    accent: "#993556",
    tagBg: "#f4c0d1",
    tagColor: "#72243e",
  },
];

/* ─── BENEFITS DATA ────────────────────────────────────────────── */
const BENEFITS = [
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      >
        <path d="M12 22C6.5 22 2 17.5 2 12S6.5 2 12 2s10 4.5 10 10-4.5 10-10 10z" />
        <path d="M8 12l3 3 5-5" />
      </svg>
    ),
    label: "Personalised Support Plans",
    desc: "Every care plan is designed around you—your goals, your pace, and your life circumstances.",
    stat: "100%",
    statLabel: "Tailored plans",
    bg: "#e3f5ee",
    accent: col.primary,
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    label: "Clear & Guided Care Process",
    desc: "No confusing paperwork or jargon. We guide you step-by-step from first contact to ongoing care.",
    stat: "4 steps",
    statLabel: "Simple journey",
    bg: "#e6f1fb",
    accent: "#185fa5",
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      >
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    label: "Experienced & Compassionate Team",
    desc: "Our support workers and nurses are fully qualified, background-checked, and genuinely care about your outcomes.",
    stat: "15+ yrs",
    statLabel: "Combined experience",
    bg: "#faeeda",
    accent: "#ba7517",
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    label: "Focus on Independence & Quality of Life",
    desc: "We believe everyone deserves to live on their own terms. Your independence and dignity are always our priority.",
    stat: "4.9★",
    statLabel: "Client satisfaction",
    bg: "#fbeaf0",
    accent: "#993556",
  },
];

/* ─── FAQ DATA ─────────────────────────────────────────────────── */
const FAQ_ITEMS = [
  {
    q: "What services do you provide?",
    a: "We offer a comprehensive range of care services including In-Home Care, Community Nursing, Support Coordination, Allied Health Services (physio, OT, speech therapy), Care Navigation, and Supported Independent Living (SIL). All services are available to NDIS participants as well as private clients.",
  },
  {
    q: "How do I get started?",
    a: "Getting started is simple. Fill out our short online form above, and one of our care coordinators will contact you within 24 hours. We'll have a friendly no-obligation conversation to understand your needs, then match you with the right service and support worker. You can also call us directly on 1300 000 000.",
  },
  {
    q: "Do you support families as well?",
    a: "Absolutely. We work closely with families and carers throughout the process. Whether you're searching for support on behalf of a loved one, need guidance navigating the NDIS, or are looking for respite care, our team is here to help the whole family unit—not just the individual receiving support.",
  },
  {
    q: "What happens after I submit the form?",
    a: "Once you submit your enquiry, you'll receive an immediate confirmation email. A care coordinator will then reach out within 24 business hours to discuss your needs in more detail. From there, we'll develop a personalised care plan together and introduce you to your support worker or nurse at your convenience.",
  },
  {
    q: "Is my information secure?",
    a: "Yes, absolutely. Your privacy is our highest priority. All information you provide is encrypted and stored securely in compliance with Australian privacy legislation. We will never share your personal details with third parties without your explicit consent. You can read our full Privacy Policy on our website.",
  },
];

/* ─── SVG ILLUSTRATION ─────────────────────────────────────────── */
const CareIllustration = () => (
  <svg
    viewBox="0 0 400 280"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ width: "100%", maxWidth: 420 }}
  >
    <circle cx="310" cy="60" r="80" fill="#e3f5ee" opacity=".6" />
    <circle cx="80" cy="220" r="50" fill="#f0fbf7" opacity=".7" />
    <circle cx="200" cy="240" r="30" fill="#e8f8f3" opacity=".5" />
    <circle cx="50" cy="50" r="5" fill="#c2dbd5" />
    <circle cx="65" cy="35" r="3" fill="#9fcfc3" />
    <circle
      cx="38"
      cy="38"
      r="2.5"
      fill="#e3f5ee"
      stroke="#9fcfc3"
      strokeWidth="1"
    />
    <circle cx="360" cy="180" r="4" fill="#c2dbd5" />
    <circle cx="372" cy="168" r="2.5" fill="#9fcfc3" />
    <rect x="40" y="225" width="320" height="6" rx="3" fill="#e3f5ee" />
    <circle
      cx="155"
      cy="72"
      r="26"
      fill="#b5d4f4"
      stroke="#85b7eb"
      strokeWidth="1.5"
    />
    <path
      d="M130 65 Q132 45 155 42 Q178 45 180 65"
      stroke="#5a3a1a"
      strokeWidth="4"
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="147" cy="68" r="2.5" fill="#185fa5" />
    <circle cx="163" cy="68" r="2.5" fill="#185fa5" />
    <path
      d="M149 78 Q155 83 161 78"
      stroke="#185fa5"
      strokeWidth="1.8"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M128 145 Q132 108 155 105 Q178 108 182 145 Q168 154 155 154 Q142 154 128 145Z"
      fill="#1aa87b"
      opacity=".9"
    />
    <path d="M148 105 L155 118 L162 105" fill="white" opacity=".6" />
    <path
      d="M162 112 Q178 120 180 132 Q182 142 175 145"
      stroke="#0a2e24"
      strokeWidth="2.2"
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="175" cy="148" r="5" fill="#0a2e24" />
    <path
      d="M128 130 Q112 142 108 162"
      stroke="#b5d4f4"
      strokeWidth="9"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M182 130 Q198 138 202 150"
      stroke="#b5d4f4"
      strokeWidth="9"
      strokeLinecap="round"
      fill="none"
    />
    <rect
      x="195"
      y="145"
      width="32"
      height="42"
      rx="5"
      fill="white"
      stroke="#c2dbd5"
      strokeWidth="1.5"
    />
    <rect x="205" y="140" width="14" height="9" rx="2" fill="#c2dbd5" />
    <line
      x1="200"
      y1="157"
      x2="222"
      y2="157"
      stroke="#9fcfc3"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <line
      x1="200"
      y1="164"
      x2="222"
      y2="164"
      stroke="#9fcfc3"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <line
      x1="200"
      y1="171"
      x2="215"
      y2="171"
      stroke="#c2dbd5"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M145 154 Q142 190 140 220"
      stroke="#0a2e24"
      strokeWidth="7"
      strokeLinecap="round"
      fill="none"
      opacity=".35"
    />
    <path
      d="M165 154 Q168 190 170 220"
      stroke="#0a2e24"
      strokeWidth="7"
      strokeLinecap="round"
      fill="none"
      opacity=".35"
    />
    <ellipse cx="140" cy="222" rx="10" ry="5" fill="#0a2e24" opacity=".3" />
    <ellipse cx="170" cy="222" rx="10" ry="5" fill="#0a2e24" opacity=".3" />
    <path
      d="M238 130 C238 124 230 118 224 124 C218 118 210 124 210 130 C210 139 224 147 224 147 C224 147 238 139 238 130Z"
      fill="#ed93b1"
      opacity=".75"
    />
    <circle
      cx="300"
      cy="118"
      r="22"
      fill="#fac775"
      stroke="#ef9f27"
      strokeWidth="1.2"
    />
    <path
      d="M279 110 Q282 94 300 91 Q318 94 321 110"
      stroke="#c4b49a"
      strokeWidth="4"
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="293" cy="115" r="2" fill="#633806" />
    <circle cx="307" cy="115" r="2" fill="#633806" />
    <path
      d="M295 122 Q300 127 305 122"
      stroke="#633806"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M288 113 Q288 109 293 109 Q298 109 298 113 Q298 117 293 117 Q288 117 288 113Z"
      stroke="#c2a060"
      strokeWidth="1.2"
      fill="none"
    />
    <path
      d="M302 113 Q302 109 307 109 Q312 109 312 113 Q312 117 307 117 Q302 117 302 113Z"
      stroke="#c2a060"
      strokeWidth="1.2"
      fill="none"
    />
    <line
      x1="298"
      y1="113"
      x2="302"
      y2="113"
      stroke="#c2a060"
      strokeWidth="1.2"
    />
    <path
      d="M281 175 Q284 148 300 145 Q316 148 319 175 L320 188 Q300 195 280 188Z"
      fill="#faeeda"
      opacity=".95"
    />
    <rect x="274" y="186" width="52" height="7" rx="3.5" fill="#c2dbd5" />
    <rect x="274" y="145" width="8" height="48" rx="4" fill="#d5ece5" />
    <rect x="318" y="145" width="8" height="48" rx="4" fill="#d5ece5" />
    <line
      x1="278"
      y1="193"
      x2="275"
      y2="224"
      stroke="#9fcfc3"
      strokeWidth="5"
      strokeLinecap="round"
    />
    <line
      x1="322"
      y1="193"
      x2="325"
      y2="224"
      stroke="#9fcfc3"
      strokeWidth="5"
      strokeLinecap="round"
    />
    <rect
      x="60"
      y="195"
      width="18"
      height="22"
      rx="3"
      fill="#c2dbd5"
      opacity=".8"
    />
    <path
      d="M69 195 Q60 180 55 165 Q70 172 69 195"
      fill="#1aa87b"
      opacity=".5"
    />
    <path
      d="M69 195 Q78 178 85 163 Q70 172 69 195"
      fill="#1aa87b"
      opacity=".6"
    />
  </svg>
);

/* ─── DATA ─────────────────────────────────────────────────────── */
const TRUST_ITEMS = [
  {
    IconComp: Icons.Heart,
    title: "Person-Centred Care",
    desc: "Your goals and choices drive every decision we make.",
  },
  {
    IconComp: Icons.Users,
    title: "Experienced Support Team",
    desc: "Qualified, background-checked professionals you can trust.",
  },
  {
    IconComp: Icons.Lock,
    title: "Secure & Confidential Process",
    desc: "Your privacy is protected at every step of your journey.",
  },
  {
    IconComp: Icons.Activity,
    title: "Support for Individuals & Families",
    desc: "Comprehensive plans built around your whole family unit.",
  },
  {
    IconComp: Icons.Map,
    title: "Easy Guided Onboarding",
    desc: "Simple steps to connect you with the right support fast.",
  },
];

const SERVICES = [
  {
    IconComp: Icons.Home,
    title: "In-Home Care",
    desc: "Personal support, domestic assistance, and companionship in the comfort of your own home.",
    bg: "#e3f5ee",
    accent: col.primary,
  },
  {
    IconComp: Icons.Plus,
    title: "Community Nursing",
    desc: "Registered nurses delivering clinical care and wound management in your community.",
    bg: "#e6f1fb",
    accent: "#185fa5",
  },
  {
    IconComp: Icons.Map,
    title: "Support Coordination",
    desc: "Expert coordinators helping you navigate and maximise your NDIS funding effectively.",
    bg: "#faeeda",
    accent: "#ba7517",
  },
  {
    IconComp: Icons.Activity,
    title: "Allied Health Services",
    desc: "Physio, OT, speech therapy and more—delivered by credentialed allied health professionals.",
    bg: "#fbeaf0",
    accent: "#993556",
  },
  {
    IconComp: Icons.Briefcase,
    title: "Care Navigation",
    desc: "Helping you cut through complexity to find and connect with the right services.",
    bg: "#eaf3de",
    accent: "#3b6d11",
  },
  {
    IconComp: Icons.StarLine,
    title: "Supported Independent Living",
    desc: "Tailored SIL arrangements empowering you to live independently with the right daily support.",
    bg: "#e3f5ee",
    accent: col.primary,
  },
];

const STRIP_ITEMS = [
  {
    IconComp: Icons.Shield,
    label: "NDIS Registered",
    sub: "Disability Support",
  },
  { IconComp: Icons.Home, label: "In-Home Nursing", sub: "Care Coordination" },
  { IconComp: Icons.Check, label: "All of Australia", sub: "Available 24/7" },
  { IconComp: Icons.Phone, label: "1300 000 000", sub: "Free Consultation" },
];

/* ─── SHARED MICRO-COMPONENTS ──────────────────────────────────── */
const SectionPill = ({ children }) => (
  <span
    style={{
      display: "inline-block",
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      color: col.primary,
      background: col.primaryLight,
      padding: "4px 14px",
      borderRadius: 50,
      marginBottom: "0.9rem",
      border: `1px solid ${col.primaryMid}`,
    }}
  >
    {children}
  </span>
);

/* ══════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ══════════════════════════════════════════════════════════════════ */
export default function ContinuityCareLanding() {
  const [hovNav, setHovNav] = useState(null);
  const [hovP, setHovP] = useState(false);
  const [hovS, setHovS] = useState(false);
  const [hovNC, setHovNC] = useState(false);
  const [hovCard, setHovCard] = useState(null);
  const [hovBtn, setHovBtn] = useState(null);
  const [activeStep, setActiveStep] = useState(null);
  const [hovWWH, setHovWWH] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);
  const [formStep, setFormStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    support: "",
    service: "",
  });
  const [visible, setVisible] = useState(false);
  const [revealedSections, setRevealedSections] = useState({});
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1440,
  );

  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    const style = document.createElement("style");
    style.textContent = KEYFRAMES;
    document.head.appendChild(style);

    setTimeout(() => setVisible(true), 60);
    return () => {
      document.head.removeChild(link);
      document.head.removeChild(style);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("data-reveal");
          if (!id) return;
          setRevealedSections((prev) =>
            prev[id] ? prev : { ...prev, [id]: true },
          );
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -10% 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const isMobile = windowWidth < 768;
  const isTablet = windowWidth < 1024;
  const sectionPadding = isMobile
    ? "4rem 1rem"
    : isTablet
      ? "5rem 1.5rem"
      : "5.5rem 3rem";
  const tightSectionPadding = isMobile
    ? "3rem 1rem"
    : isTablet
      ? "3.25rem 1.5rem"
      : "3.5rem 3rem";
  const heroPadding = isMobile
    ? "4rem 1rem 3.5rem"
    : isTablet
      ? "5rem 1.5rem 4.5rem"
      : "5.5rem 3rem 5rem";
  const navPadding = isMobile
    ? "0.9rem 1rem"
    : isTablet
      ? "1rem 1.5rem"
      : "1rem 3rem";
  const footerPadding = isMobile
    ? "3rem 1rem 2rem"
    : isTablet
      ? "3.5rem 1.5rem 2.25rem"
      : "4rem 3rem 2.5rem";
  const bottomBarPadding = isMobile
    ? "1.2rem 1rem"
    : isTablet
      ? "1.3rem 1.5rem"
      : "1.4rem 3rem";
  const containerInlinePadding = isMobile
    ? "0 1rem"
    : isTablet
      ? "0 1.5rem"
      : "0 3rem";

  const NAV_ITEMS = ["Services", "About", "NDIS", "Locations", "Contact"];
  const HERO_BADGES = [
    { IconComp: Icons.Shield, label: "Professional Care" },
    { IconComp: Icons.Users, label: "Personalised Support" },
    { IconComp: Icons.Check, label: "Trusted Services" },
    { IconComp: Icons.Home, label: "In-Home Services" },
  ];

  const getRevealProps = (id, animation = "up", delay = 0) => ({
    "data-reveal": id,
    className: `cc-reveal cc-reveal-${animation}${revealedSections[id] ? " is-visible" : ""}`,
    style: { "--reveal-delay": `${delay}ms` },
  });

  return (
    <div
      style={{
        fontFamily: "'DM Sans',sans-serif",
        background: col.bg,
        color: col.text,
        minHeight: "100vh",
      }}
    >
      {/* ══ NAV ══════════════════════════════════════════════════ */}
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          flexWrap: isMobile ? "wrap" : "nowrap",
          padding: navPadding,
          background: col.white,
          borderBottom: `1px solid ${col.borderLight}`,
          position: "sticky",
          top: 0,
          zIndex: 100,
          boxShadow: "0 1px 12px rgba(10,46,36,.05)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            minWidth: 0,
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 11,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              background: `linear-gradient(135deg,${col.primary},${col.primaryDark})`,
            }}
          >
            <Icons.Heart size={18} color="white" />
          </div>
          <div>
            <div
              style={{
                fontSize: 15,
                fontWeight: 700,
                color: col.navyMid,
                letterSpacing: "-0.01em",
              }}
            >
              Continuity Care
            </div>
            <div
              style={{
                fontSize: 10,
                color: col.textLight,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
              }}
            >
              NDIS Registered Provider
            </div>
          </div>
        </div>

        <ul
          style={{
            display: isMobile ? "none" : "flex",
            gap: isTablet ? "1.15rem" : "2rem",
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
        >
          {NAV_ITEMS.map((item) => (
            <li key={item}>
              <a
                style={{
                  textDecoration: "none",
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: "pointer",
                  color: hovNav === item ? col.primary : col.textMuted,
                  transition: "color .2s",
                }}
                onMouseEnter={() => setHovNav(item)}
                onMouseLeave={() => setHovNav(null)}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        <button
          onMouseEnter={() => setHovNC(true)}
          onMouseLeave={() => setHovNC(false)}
          style={{
            background: hovNC ? col.primaryDark : col.primary,
            color: col.white,
            border: "none",
            padding: "9px 22px",
            borderRadius: 50,
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: "inherit",
            transform: hovNC ? "translateY(-1px)" : "none",
            transition: "background .2s,transform .15s",
            width: isMobile ? "100%" : "auto",
            justifyContent: "center",
          }}
        >
          Get Started
        </button>
      </nav>

      {/* ══ HERO ═════════════════════════════════════════════════ */}
      {visible && (
        <section
          style={{
            position: "relative",
            overflow: "hidden",
            padding: heroPadding,
            background:
              "linear-gradient(180deg, #f7fbfa 0%, #f4faf7 55%, #eef8f3 100%)",
          }}
        >
          {/* soft background glow */}
          <div
            style={{
              position: "absolute",
              top: -120,
              left: -120,
              width: 320,
              height: 320,
              borderRadius: "50%",
              background: "rgba(26,168,123,0.08)",
              filter: "blur(10px)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: -80,
              top: 20,
              width: 260,
              height: 260,
              borderRadius: "50%",
              background: "rgba(15,110,86,0.06)",
              filter: "blur(10px)",
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: isTablet ? "1fr" : "1.08fr 0.92fr",
              alignItems: "center",
              gap: isMobile ? "2rem" : isTablet ? "3rem" : "4rem",
              textAlign: isMobile ? "center" : "left",
            }}
          >
            {/* LEFT */}
            <div
              className="cc-la"
              style={{
                position: "relative",
                zIndex: 2,
                order: isTablet ? 1 : 0,
              }}
            >
              {/* eyebrow */}
              <div
                className="cc-a1"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  background: col.white,
                  color: col.primaryDark,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  padding: "8px 16px",
                  borderRadius: 999,
                  marginBottom: "1.4rem",
                  border: `1px solid ${col.borderLight}`,
                  boxShadow: "0 8px 24px rgba(10,46,36,.05)",
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: col.primary,
                    boxShadow: `0 0 0 6px ${col.primaryLight}`,
                  }}
                />
                Trusted NDIS & In-Home Care Provider
              </div>

              {/* headline */}
              <h1
                className="cc-a2"
                style={{
                  fontFamily: "'DM Serif Display',serif",
                  fontSize: "clamp(2.5rem, 5vw, 4.35rem)",
                  lineHeight: 1.02,
                  letterSpacing: "-0.03em",
                  color: col.navy,
                  margin: "0 0 1.25rem",
                  maxWidth: 680,
                }}
              >
                Compassionate care that helps you{" "}
                <span
                  style={{
                    color: col.primary,
                    fontStyle: "italic",
                    whiteSpace: "nowrap",
                  }}
                >
                  live independently
                </span>
              </h1>

              {/* paragraph */}
              <p
                className="cc-a3"
                style={{
                  fontSize: 17,
                  color: col.textMuted,
                  lineHeight: 1.85,
                  maxWidth: 610,
                  margin: "0 0 2rem",
                }}
              >
                We support individuals and families with disability care,
                in-home services, nursing, and care coordination — making it
                easier to access the right support with confidence, clarity, and
                continuity.
              </p>

              {/* action row */}
              <div
                className="cc-a4"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "1rem",
                  alignItems: "center",
                  marginBottom: "1.8rem",
                  justifyContent: isMobile ? "center" : "flex-start",
                }}
              >
                <button
                  onMouseEnter={() => setHovP(true)}
                  onMouseLeave={() => setHovP(false)}
                  style={{
                    background: hovP ? col.primaryDark : col.primary,
                    color: col.white,
                    border: "none",
                    padding: "16px 28px",
                    borderRadius: 999,
                    fontSize: 15,
                    fontWeight: 700,
                    cursor: "pointer",
                    fontFamily: "inherit",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    boxShadow: hovP
                      ? "0 14px 34px rgba(26,168,123,.30)"
                      : "0 10px 28px rgba(26,168,123,.22)",
                    transform: hovP ? "translateY(-2px)" : "translateY(0)",
                    transition: "all .22s ease",
                  }}
                >
                  Start Your Care Journey
                  <Icons.Arrow size={16} color="white" />
                </button>

                <button
                  onMouseEnter={() => setHovS(true)}
                  onMouseLeave={() => setHovS(false)}
                  style={{
                    background: hovS ? col.white : "rgba(255,255,255,.55)",
                    color: col.navyMid,
                    border: `1.5px solid ${hovS ? col.primary : col.border}`,
                    padding: "15px 24px",
                    borderRadius: 999,
                    fontSize: 15,
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "inherit",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    backdropFilter: "blur(8px)",
                    boxShadow: hovS
                      ? "0 8px 24px rgba(10,46,36,.08)"
                      : "0 4px 14px rgba(10,46,36,.04)",
                    transform: hovS ? "translateY(-1px)" : "translateY(0)",
                    transition: "all .22s ease",
                  }}
                >
                  <Icons.Phone size={15} color={col.navyMid} />
                  Talk to Our Team
                </button>
              </div>

              {/* proof row */}
              <div
                className="cc-a5"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.85rem",
                  marginBottom: "2rem",
                  justifyContent: isMobile ? "center" : "flex-start",
                }}
              >
                {[
                  { IconComp: Icons.Shield, label: "NDIS Registered" },
                  { IconComp: Icons.Users, label: "Personalised Support" },
                  { IconComp: Icons.Check, label: "Qualified Care Team" },
                  { IconComp: Icons.Home, label: "In-Home Services" },
                ].map(({ IconComp, label }) => (
                  <div
                    key={label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      background: "rgba(255,255,255,.78)",
                      border: `1px solid ${col.borderLight}`,
                      borderRadius: 999,
                      padding: "9px 14px",
                      fontSize: 12.5,
                      fontWeight: 600,
                      color: col.navyMid,
                      boxShadow: "0 8px 18px rgba(10,46,36,.04)",
                      backdropFilter: "blur(8px)",
                    }}
                  >
                    <div
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: "50%",
                        background: col.primaryLight,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <IconComp size={12} color={col.primary} />
                    </div>
                    {label}
                  </div>
                ))}
              </div>

              {/* metric row */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: isMobile ? "1.25rem" : "2.2rem",
                  alignItems: "center",
                  justifyContent: isMobile ? "center" : "flex-start",
                }}
              >
                {[
                  ["2,400+", "Clients supported"],
                  ["4.9/5", "Average satisfaction"],
                  ["24 hrs", "Typical callback time"],
                ].map(([num, label]) => (
                  <div key={label}>
                    <div
                      style={{
                        fontFamily: "'DM Serif Display',serif",
                        fontSize: 30,
                        lineHeight: 1,
                        color: col.navy,
                        marginBottom: 4,
                      }}
                    >
                      {num}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        color: col.textLight,
                        fontWeight: 500,
                      }}
                    >
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT */}
            <div
              className="cc-ra"
              style={{
                position: "relative",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: isMobile ? "auto" : 560,
                order: isTablet ? 2 : 0,
              }}
            >
              {/* main card */}
              <div
                style={{
                  width: "100%",
                  maxWidth: isMobile ? "100%" : 500,
                  background: "rgba(255,255,255,.92)",
                  border: `1px solid ${col.borderLight}`,
                  borderRadius: 30,
                  padding: "1.5rem",
                  boxShadow: "0 28px 80px rgba(10,46,36,.12)",
                  backdropFilter: "blur(10px)",
                  position: "relative",
                  zIndex: 2,
                }}
              >
                {/* top meta */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: isTablet ? "center" : "space-between",
                    gap: 12,
                    alignItems: "center",
                    marginBottom: "1rem",
                  }}
                >
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      background: col.primaryLight,
                      color: col.primaryDark,
                      padding: "7px 12px",
                      borderRadius: 999,
                      fontSize: 12,
                      fontWeight: 700,
                      border: `1px solid ${col.primaryMid}`,
                    }}
                  >
                    <Icons.Shield size={13} color={col.primary} />
                    NDIS Registered
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      background: col.white,
                      border: `1px solid ${col.borderLight}`,
                      borderRadius: 999,
                      padding: "6px 10px",
                    }}
                  >
                    {[...Array(5)].map((_, i) => (
                      <Icons.Star key={i} size={13} />
                    ))}
                    <span
                      style={{
                        fontSize: 12.5,
                        color: col.textMuted,
                        fontWeight: 600,
                      }}
                    >
                      4.9 rating
                    </span>
                  </div>
                </div>

                {/* main visual */}
                <div
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(227,245,238,0.9) 0%, rgba(247,251,250,1) 100%)",
                    border: `1px solid ${col.borderLight}`,
                    borderRadius: 24,
                    padding: "1.25rem 1.25rem 1rem",
                    marginBottom: "1rem",
                  }}
                >
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: isMobile ? "1fr" : "1.05fr .95fr",
                      gap: isMobile ? "1.25rem" : "1rem",
                      alignItems: "center",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: 13,
                          fontWeight: 700,
                          color: col.primaryDark,
                          marginBottom: 8,
                          letterSpacing: ".03em",
                          textTransform: "uppercase",
                        }}
                      >
                        Care Dashboard
                      </div>
                      <div
                        style={{
                          fontFamily: "'DM Serif Display',serif",
                          fontSize: 24,
                          lineHeight: 1.2,
                          color: col.navy,
                          marginBottom: 10,
                        }}
                      >
                        Support tailored to your goals
                      </div>
                      <p
                        style={{
                          fontSize: 13.5,
                          color: col.textMuted,
                          lineHeight: 1.75,
                          margin: 0,
                        }}
                      >
                        Personal care, nursing, coordination, and allied health
                        — matched around your needs.
                      </p>
                    </div>

                    <div
                      style={{
                        background: col.white,
                        border: `1px solid ${col.borderLight}`,
                        borderRadius: 20,
                        padding: "1rem",
                        boxShadow: "0 10px 24px rgba(10,46,36,.05)",
                      }}
                    >
                      <CareIllustration />
                    </div>
                  </div>
                </div>

                {/* service grid */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
                    gap: 10,
                  }}
                >
                  {[
                    "Disability Support",
                    "In-Home Nursing",
                    "Care Coordination",
                    "Allied Health",
                  ].map((s) => (
                    <div
                      key={s}
                      style={{
                        background: col.white,
                        border: `1px solid ${col.borderLight}`,
                        borderRadius: 14,
                        padding: "12px 14px",
                        fontSize: 13,
                        fontWeight: 600,
                        color: col.navyMid,
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        boxShadow: "0 6px 16px rgba(10,46,36,.03)",
                      }}
                    >
                      <div
                        style={{
                          width: 22,
                          height: 22,
                          borderRadius: "50%",
                          background: col.primaryLight,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <Icons.Check size={12} color={col.primary} />
                      </div>
                      {s}
                    </div>
                  ))}
                </div>
              </div>

              {/* floating card left bottom */}
              <div
                className="cc-s1"
                style={{
                  display: isMobile ? "none" : "flex",
                  position: "absolute",
                  left: -18,
                  bottom: 24,
                  background: col.white,
                  border: `1px solid ${col.borderLight}`,
                  borderRadius: 18,
                  padding: "14px 16px",
                  alignItems: "center",
                  gap: 12,
                  boxShadow: "0 16px 34px rgba(10,46,36,.10)",
                  minWidth: 170,
                  zIndex: 3,
                }}
              >
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 12,
                    background: col.primaryLight,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icons.Users size={18} color={col.primary} />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'DM Serif Display',serif",
                      fontSize: 20,
                      lineHeight: 1,
                      color: col.navy,
                    }}
                  >
                    2,400+
                  </div>
                  <div
                    style={{
                      fontSize: 11.5,
                      color: col.textLight,
                      marginTop: 4,
                    }}
                  >
                    Families supported
                  </div>
                </div>
              </div>

              {/* floating card right top */}
              <div
                className="cc-s2"
                style={{
                  display: isMobile ? "none" : "flex",
                  position: "absolute",
                  right: -18,
                  top: 34,
                  background: col.white,
                  border: `1px solid ${col.borderLight}`,
                  borderRadius: 18,
                  padding: "14px 16px",
                  alignItems: "center",
                  gap: 12,
                  boxShadow: "0 16px 34px rgba(10,46,36,.10)",
                  minWidth: 168,
                  zIndex: 3,
                }}
              >
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 12,
                    background: "#fff7e3",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icons.Star size={18} />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'DM Serif Display',serif",
                      fontSize: 20,
                      lineHeight: 1,
                      color: col.navy,
                    }}
                  >
                    4.9 / 5
                  </div>
                  <div
                    style={{
                      fontSize: 11.5,
                      color: col.textLight,
                      marginTop: 4,
                    }}
                  >
                    Satisfaction rate
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
      {/* ══ TRUST STRIP ══════════════════════════════════════════ */}
      <section
        style={{
          background: col.white,
          borderTop: `1px solid ${col.borderLight}`,
          borderBottom: `1px solid ${col.borderLight}`,
          padding: tightSectionPadding,
        }}
      >
        <div
          {...getRevealProps("trust-strip", "up", 40)}
          style={{ maxWidth: 1200, margin: "0 auto" }}
        >
          <div style={{ textAlign: "center", marginBottom: "2.4rem" }}>
            <SectionPill>Why Choose Us</SectionPill>
            <p style={{ fontSize: 14, color: col.textLight, margin: 0 }}>
              Everything we do is built around your wellbeing and independence.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile
                ? "1fr"
                : isTablet
                  ? "repeat(2,1fr)"
                  : "repeat(5,1fr)",
              gap: "1.2rem",
            }}
          >
            {TRUST_ITEMS.map(({ IconComp, title, desc }, i) => (
              <div
                key={i}
                className={`trust-item cc-reveal cc-reveal-up${revealedSections["trust-strip"] ? " is-visible" : ""}`}
                style={{
                  "--reveal-delay": `${80 + i * 70}ms`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  padding: "1.8rem 1rem",
                  background: col.bg,
                  borderRadius: 18,
                  border: `1px solid ${col.borderLight}`,
                  boxShadow: "0 2px 10px rgba(10,46,36,.04)",
                }}
              >
                <div
                  style={{
                    width: 54,
                    height: 54,
                    background: col.primaryLight,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1rem",
                    border: `1.5px solid ${col.primaryMid}`,
                  }}
                >
                  <IconComp size={24} />
                </div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: col.navy,
                    marginBottom: 6,
                    lineHeight: 1.35,
                  }}
                >
                  {title}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: col.textMuted,
                    lineHeight: 1.65,
                  }}
                >
                  {desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SERVICES ═════════════════════════════════════════════ */}
      <section style={{ padding: sectionPadding, background: col.bg }}>
        <div
          {...getRevealProps("services", "up", 40)}
          style={{ maxWidth: 1200, margin: "0 auto" }}
        >
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <SectionPill>What We Offer</SectionPill>
            <h2
              style={{
                fontFamily: "'DM Serif Display',serif",
                fontSize: "clamp(1.8rem,2.8vw,2.5rem)",
                fontWeight: 400,
                color: col.navy,
                margin: "0 0 1rem",
                lineHeight: 1.2,
              }}
            >
              Our Services
            </h2>
            <p
              style={{
                fontSize: 16,
                color: col.textMuted,
                maxWidth: 520,
                margin: "0 auto",
                lineHeight: 1.75,
              }}
            >
              We provide a range of personalised care and support services
              tailored to your needs.
            </p>
          </div>

          {/* 3 × 2 grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile
                ? "1fr"
                : isTablet
                  ? "repeat(2,1fr)"
                  : "repeat(3,1fr)",
              gap: "1.5rem",
            }}
          >
            {SERVICES.map(({ IconComp, title, desc, bg, accent }, i) => (
              <div
                key={i}
                className={`svc-card cc-reveal cc-reveal-up${revealedSections["services"] ? " is-visible" : ""}`}
                onMouseEnter={() => setHovCard(i)}
                onMouseLeave={() => setHovCard(null)}
                style={{
                  "--reveal-delay": `${100 + i * 80}ms`,
                  background: col.white,
                  borderRadius: 20,
                  padding: "2rem",
                  border: `1px solid ${hovCard === i ? accent : col.borderLight}`,
                  boxShadow:
                    hovCard === i
                      ? "0 14px 40px rgba(10,46,36,.13)"
                      : "0 2px 16px rgba(10,46,36,.06)",
                  transform: hovCard === i ? "translateY(-5px)" : "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                }}
              >
                {/* Icon box */}
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    background: bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    border: `1.5px solid ${accent}22`,
                  }}
                >
                  <IconComp size={26} color={accent} />
                </div>

                <div style={{ flex: 1 }}>
                  <h3
                    style={{
                      fontFamily: "'DM Serif Display',serif",
                      fontSize: 19,
                      fontWeight: 400,
                      color: col.navy,
                      margin: "0 0 0.5rem",
                      lineHeight: 1.3,
                    }}
                  >
                    {title}
                  </h3>
                  <p
                    style={{
                      fontSize: 14,
                      color: col.textMuted,
                      lineHeight: 1.72,
                      margin: 0,
                    }}
                  >
                    {desc}
                  </p>
                </div>

                <button
                  className="svc-btn"
                  onMouseEnter={() => setHovBtn(i)}
                  onMouseLeave={() => setHovBtn(null)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 7,
                    background: hovBtn === i ? col.primary : "transparent",
                    color: hovBtn === i ? col.white : col.primary,
                    border: `1.5px solid ${col.primary}`,
                    padding: "9px 20px",
                    borderRadius: 50,
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "inherit",
                    alignSelf: "flex-start",
                  }}
                >
                  Learn More
                  <Icons.Arrow
                    size={14}
                    color={hovBtn === i ? col.white : col.primary}
                  />
                </button>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div style={{ textAlign: "center", marginTop: "3.5rem" }}>
            <p
              style={{
                fontSize: 15,
                color: col.textMuted,
                marginBottom: "1.2rem",
              }}
            >
              Not sure which service is right for you?
            </p>
            <button
              style={{
                background: col.primary,
                color: col.white,
                border: "none",
                padding: "14px 32px",
                borderRadius: 50,
                fontSize: 15,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "inherit",
                boxShadow: "0 4px 22px rgba(26,168,123,.3)",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              Talk to Our Care Team <Icons.Phone size={16} color="white" />
            </button>
          </div>
        </div>
      </section>

      {/* ══ HOW IT WORKS ═════════════════════════════════════════ */}
      <section
        style={{
          background: col.white,
          borderTop: `1px solid ${col.borderLight}`,
          padding: sectionPadding,
        }}
      >
        <div
          {...getRevealProps("how-it-works", "up", 40)}
          style={{ maxWidth: 1100, margin: "0 auto" }}
        >
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <SectionPill>Simple Process</SectionPill>
            <h2
              style={{
                fontFamily: "'DM Serif Display',serif",
                fontSize: "clamp(1.8rem,2.8vw,2.5rem)",
                fontWeight: 400,
                color: col.navy,
                margin: "0 0 1rem",
                lineHeight: 1.2,
              }}
            >
              How It Works
            </h2>
            <p
              style={{
                fontSize: 16,
                color: col.textMuted,
                maxWidth: 480,
                margin: "0 auto",
                lineHeight: 1.75,
              }}
            >
              Getting started is easy. Follow these four simple steps and we'll
              have the right support in place before you know it.
            </p>
          </div>

          {/* Steps row */}
          <div style={{ position: "relative" }}>
            {/* Connector line (desktop) */}
            {!isMobile && (
              <div
                style={{
                  position: "absolute",
                  top: 52,
                  left: "12.5%",
                  right: "12.5%",
                  height: 2,
                  background: `linear-gradient(90deg, ${col.primaryMid}, ${col.primary}, ${col.primaryMid})`,
                  zIndex: 0,
                  borderRadius: 2,
                }}
              >
                {/* Animated fill overlay */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: `repeating-linear-gradient(90deg,${col.primary} 0,${col.primary} 8px,transparent 8px,transparent 18px)`,
                    opacity: 0.35,
                    borderRadius: 2,
                  }}
                />
              </div>
            )}

            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile
                  ? "1fr"
                  : isTablet
                    ? "repeat(2,1fr)"
                    : "repeat(4,1fr)",
                gap: "1.5rem",
                position: "relative",
                zIndex: 1,
              }}
            >
              {HIW_STEPS.map(
                (
                  { num, title, desc, icon: StepIcon, detail, detailIcon },
                  i,
                ) => {
                  const isActive = activeStep === i;
                  return (
                    <div
                      key={i}
                      className={`hiw-step cc-reveal cc-reveal-up${isActive ? " active" : ""}${revealedSections["how-it-works"] ? " is-visible" : ""}`}
                      onMouseEnter={() => setActiveStep(i)}
                      onMouseLeave={() => setActiveStep(null)}
                      style={{
                        "--reveal-delay": `${120 + i * 90}ms`,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                        cursor: "default",
                        transform: isActive ? "translateY(-6px)" : "none",
                        boxShadow: isActive
                          ? "0 16px 44px rgba(10,46,36,.13)"
                          : "none",
                        background: isActive ? col.bg : "transparent",
                        borderRadius: 20,
                        padding: "1.5rem 1rem",
                        border: isActive
                          ? `1px solid ${col.borderLight}`
                          : "1px solid transparent",
                        transition: "all .25s",
                      }}
                    >
                      {/* Step number bubble */}
                      <div
                        className="hiw-num"
                        style={{
                          width: 68,
                          height: 68,
                          borderRadius: "50%",
                          background: isActive
                            ? `linear-gradient(135deg,${col.primary},${col.primaryDark})`
                            : col.white,
                          border: `2.5px solid ${isActive ? col.primary : col.border}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          marginBottom: "1.4rem",
                          position: "relative",
                          flexShrink: 0,
                          boxShadow: isActive
                            ? `0 0 0 8px rgba(26,168,123,0.12)`
                            : "0 2px 12px rgba(10,46,36,.08)",
                          transition:
                            "background .3s,border-color .3s,box-shadow .3s",
                          zIndex: 2,
                        }}
                      >
                        {/* Inner icon */}
                        <StepIcon
                          size={26}
                          color={isActive ? col.white : col.primary}
                        />

                        {/* Step badge */}
                        <div
                          style={{
                            position: "absolute",
                            top: -6,
                            right: -6,
                            width: 22,
                            height: 22,
                            borderRadius: "50%",
                            background: isActive ? col.navy : col.primaryDark,
                            color: col.white,
                            fontSize: 9,
                            fontWeight: 800,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            letterSpacing: "0.02em",
                            border: `2px solid ${col.white}`,
                            transition: "background .3s",
                          }}
                        >
                          {num}
                        </div>
                      </div>

                      {/* Text */}
                      <h3
                        style={{
                          fontFamily: "'DM Serif Display',serif",
                          fontSize: 17,
                          fontWeight: 400,
                          color: col.navy,
                          margin: "0 0 0.6rem",
                          lineHeight: 1.3,
                        }}
                      >
                        {title}
                      </h3>
                      <p
                        style={{
                          fontSize: 13,
                          color: col.textMuted,
                          lineHeight: 1.7,
                          margin: "0 0 1rem",
                        }}
                      >
                        {desc}
                      </p>

                      {/* Detail chip */}
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 5,
                          background: isActive ? col.primaryLight : col.bg,
                          border: `1px solid ${isActive ? col.primaryMid : col.borderLight}`,
                          borderRadius: 50,
                          padding: "4px 12px",
                          fontSize: 11,
                          fontWeight: 600,
                          color: col.primaryDark,
                          transition: "background .25s,border-color .25s",
                        }}
                      >
                        <span style={{ fontSize: 12 }}>{detailIcon}</span>
                        {detail}
                      </div>
                    </div>
                  );
                },
              )}
            </div>
          </div>

          {/* Progress indicator dots */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 8,
              marginTop: "2.5rem",
            }}
          >
            {HIW_STEPS.map((_, i) => (
              <div
                key={i}
                onMouseEnter={() => setActiveStep(i)}
                onMouseLeave={() => setActiveStep(null)}
                style={{
                  width: activeStep === i ? 28 : 8,
                  height: 8,
                  borderRadius: 4,
                  background: activeStep === i ? col.primary : col.border,
                  transition: "width .3s,background .3s",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>

          {/* CTA block */}
          <div
            style={{
              marginTop: "3.5rem",
              background: `linear-gradient(135deg,${col.primaryLight} 0%,#d0f0e4 100%)`,
              borderRadius: 24,
              padding: "2.5rem 3rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "1.5rem",
              border: `1px solid ${col.primaryMid}`,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "'DM Serif Display',serif",
                  fontSize: 22,
                  fontWeight: 400,
                  color: col.navy,
                  marginBottom: 6,
                  lineHeight: 1.3,
                }}
              >
                Ready to get started?
              </div>
              <p
                style={{
                  fontSize: 14,
                  color: col.textMuted,
                  margin: 0,
                  maxWidth: 400,
                }}
              >
                Join thousands of Australians who've found the right care
                through Continuity Care. Your journey starts with one simple
                step.
              </p>
            </div>
            <div
              style={{
                display: "flex",
                gap: "1rem",
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <button
                className="hiw-cta-btn"
                style={{
                  background: col.primary,
                  color: col.white,
                  border: "none",
                  padding: "14px 28px",
                  borderRadius: 50,
                  fontSize: 15,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  boxShadow: "0 4px 22px rgba(26,168,123,.3)",
                }}
              >
                Start Your Care Journey
                <Icons.Arrow size={16} color="white" />
              </button>
              <button
                style={{
                  background: "transparent",
                  color: col.navyMid,
                  border: `1.5px solid ${col.border}`,
                  padding: "13px 22px",
                  borderRadius: 50,
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  transition: "border-color .2s,background .2s",
                }}
              >
                <Icons.Phone size={15} color={col.navyMid} /> Speak to Someone
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ══ WHO WE HELP ══════════════════════════════════════════ */}
      <section
        style={{
          background: col.bg,
          padding: sectionPadding,
          borderTop: `1px solid ${col.borderLight}`,
        }}
      >
        <div
          {...getRevealProps("who-we-help", "up", 40)}
          style={{ maxWidth: 1200, margin: "0 auto" }}
        >
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <SectionPill>Our Clients</SectionPill>
            <h2
              style={{
                fontFamily: "'DM Serif Display',serif",
                fontSize: "clamp(1.8rem,2.8vw,2.5rem)",
                fontWeight: 400,
                color: col.navy,
                margin: "0 0 1rem",
                lineHeight: 1.2,
              }}
            >
              Who We Help
            </h2>
            <p
              style={{
                fontSize: 16,
                color: col.textMuted,
                maxWidth: 520,
                margin: "0 auto",
                lineHeight: 1.75,
              }}
            >
              Whether you're seeking support for yourself or a loved one, we're
              here for you. Find yourself below and discover how we can help.
            </p>
          </div>

          {/* 4-card grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile
                ? "1fr"
                : isTablet
                  ? "repeat(2,1fr)"
                  : "repeat(4,1fr)",
              gap: "1.5rem",
            }}
          >
            {WWH_CARDS.map(
              (
                {
                  emoji,
                  tag,
                  title,
                  desc,
                  points,
                  bg,
                  accent,
                  tagBg,
                  tagColor,
                },
                i,
              ) => {
                const isHov = hovWWH === i;
                return (
                  <div
                    key={i}
                    className={`wwh-card cc-reveal cc-reveal-up${revealedSections["who-we-help"] ? " is-visible" : ""}`}
                    onMouseEnter={() => setHovWWH(i)}
                    onMouseLeave={() => setHovWWH(null)}
                    style={{
                      "--reveal-delay": `${100 + i * 80}ms`,
                      background: isHov ? col.white : col.white,
                      border: `1.5px solid ${isHov ? accent : col.borderLight}`,
                      borderRadius: 22,
                      padding: "2rem 1.6rem",
                      display: "flex",
                      flexDirection: "column",
                      gap: "1rem",
                      boxShadow: isHov
                        ? `0 18px 48px rgba(10,46,36,.14), 0 0 0 1px ${accent}22`
                        : "0 2px 14px rgba(10,46,36,.05)",
                      transform: isHov
                        ? "translateY(-6px) scale(1.01)"
                        : "none",
                    }}
                  >
                    {/* Emoji + Tag row */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div
                        style={{
                          width: 56,
                          height: 56,
                          background: bg,
                          borderRadius: 16,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 26,
                          flexShrink: 0,
                          border: `1.5px solid ${accent}22`,
                          boxShadow: isHov ? `0 4px 14px ${accent}30` : "none",
                          transition: "box-shadow .25s",
                        }}
                      >
                        {emoji}
                      </div>
                      <span
                        style={{
                          background: tagBg,
                          color: tagColor,
                          fontSize: 10,
                          fontWeight: 700,
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                          padding: "4px 10px",
                          borderRadius: 50,
                        }}
                      >
                        {tag}
                      </span>
                    </div>

                    {/* Title */}
                    <h3
                      style={{
                        fontFamily: "'DM Serif Display',serif",
                        fontSize: 17,
                        fontWeight: 400,
                        color: col.navy,
                        margin: 0,
                        lineHeight: 1.35,
                      }}
                    >
                      {title}
                    </h3>

                    {/* Description */}
                    <p
                      style={{
                        fontSize: 13.5,
                        color: col.textMuted,
                        lineHeight: 1.72,
                        margin: 0,
                        flex: 1,
                      }}
                    >
                      {desc}
                    </p>

                    {/* Bullet points */}
                    <ul
                      style={{
                        listStyle: "none",
                        margin: 0,
                        padding: 0,
                        display: "flex",
                        flexDirection: "column",
                        gap: 6,
                      }}
                    >
                      {points.map((pt) => (
                        <li
                          key={pt}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            fontSize: 12.5,
                            color: col.text,
                            fontWeight: 500,
                          }}
                        >
                          <div
                            style={{
                              width: 18,
                              height: 18,
                              borderRadius: "50%",
                              background: bg,
                              border: `1px solid ${accent}44`,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            <svg
                              width="10"
                              height="10"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke={accent}
                              strokeWidth="2.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          </div>
                          {pt}
                        </li>
                      ))}
                    </ul>

                    {/* CTA link */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 5,
                        marginTop: 4,
                        fontSize: 13,
                        fontWeight: 600,
                        color: accent,
                        cursor: "pointer",
                      }}
                    >
                      Learn how we can help
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={accent}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12h14" />
                        <path d="M13 6l6 6-6 6" />
                      </svg>
                    </div>
                  </div>
                );
              },
            )}
          </div>
        </div>
      </section>

      {/* ══ ONBOARDING FORM ══════════════════════════════════════ */}
      <section
        style={{
          background: `linear-gradient(160deg, ${col.navy} 0%, #0f4535 55%, #0a2e24 100%)`,
          padding: sectionPadding,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative blobs */}
        <div
          style={{
            position: "absolute",
            top: -80,
            right: -80,
            width: 320,
            height: 320,
            background: "rgba(26,168,123,0.12)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -60,
            left: -60,
            width: 240,
            height: 240,
            background: "rgba(26,168,123,0.08)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />

        <div
          {...getRevealProps("onboarding", "zoom", 40)}
          style={{
            maxWidth: 760,
            margin: "0 auto",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "2.8rem" }}>
            <span
              style={{
                display: "inline-block",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: col.primary,
                background: "rgba(26,168,123,0.18)",
                padding: "4px 14px",
                borderRadius: 50,
                marginBottom: "1rem",
                border: "1px solid rgba(26,168,123,0.3)",
              }}
            >
              Get Started Today
            </span>
            <h2
              style={{
                fontFamily: "'DM Serif Display',serif",
                fontSize: "clamp(1.8rem,2.8vw,2.4rem)",
                fontWeight: 400,
                color: col.white,
                margin: "0 0 0.8rem",
                lineHeight: 1.25,
              }}
            >
              Start Your Care Journey
            </h2>
            <p
              style={{
                fontSize: 15,
                color: "#a5d5c7",
                margin: 0,
                lineHeight: 1.7,
              }}
            >
              Tell us a little about your needs and we'll match you with the
              right support. No obligation—just the right care, faster.
            </p>
          </div>

          {/* Progress indicator */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.6rem",
              marginBottom: "2.5rem",
            }}
          >
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      background:
                        s < formStep
                          ? col.primary
                          : s === formStep
                            ? col.white
                            : "rgba(255,255,255,0.15)",
                      border: `2px solid ${s <= formStep ? col.primary : "rgba(255,255,255,0.2)"}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "background .3s,border-color .3s",
                    }}
                  >
                    {s < formStep ? (
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="white"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          color:
                            s === formStep ? col.navy : "rgba(255,255,255,0.4)",
                        }}
                      >
                        {s}
                      </span>
                    )}
                  </div>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 500,
                      color:
                        s === formStep ? col.white : "rgba(255,255,255,0.4)",
                      transition: "color .3s",
                    }}
                  >
                    {["Your Details", "Your Needs", "Confirmation"][s - 1]}
                  </span>
                </div>
                {s < 3 && (
                  <div
                    style={{
                      width: 40,
                      height: 2,
                      borderRadius: 1,
                      background:
                        s < formStep ? col.primary : "rgba(255,255,255,0.15)",
                      transition: "background .3s",
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Form Card */}
          {!submitted ? (
            <div
              style={{
                background: col.white,
                borderRadius: 24,
                padding: isMobile ? "1.25rem" : isTablet ? "2rem" : "2.5rem",
                boxShadow: "0 24px 60px rgba(0,0,0,0.25)",
              }}
            >
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: col.textLight,
                  marginBottom: "1.8rem",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span
                  style={{
                    background: col.primaryLight,
                    color: col.primary,
                    fontSize: 11,
                    fontWeight: 700,
                    padding: "3px 10px",
                    borderRadius: 50,
                    border: `1px solid ${col.primaryMid}`,
                  }}
                >
                  Step {formStep} of 3
                </span>
                {formStep === 1 && "Let's start with your basic details"}
                {formStep === 2 && "Tell us what support you're looking for"}
                {formStep === 3 && "Almost done! Review and confirm"}
              </div>

              {/* STEP 1 FIELDS */}
              {formStep === 1 && (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1.2rem",
                  }}
                >
                  {/* Full Name */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: 13,
                        fontWeight: 600,
                        color: col.text,
                        marginBottom: 6,
                      }}
                    >
                      Full Name <span style={{ color: col.primary }}>*</span>
                    </label>
                    <input
                      className="cc-input"
                      type="text"
                      placeholder="e.g. Sarah Thompson"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData((f) => ({ ...f, fullName: e.target.value }))
                      }
                      style={{
                        width: "100%",
                        padding: "13px 16px",
                        borderRadius: 12,
                        border: `1.5px solid ${col.borderLight}`,
                        fontSize: 14,
                        color: col.text,
                        background: col.bg,
                        boxSizing: "border-box",
                      }}
                    />
                  </div>
                  {/* Email + Phone row */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
                      gap: isMobile ? "0.85rem" : "1rem",
                    }}
                  >
                    <div>
                      <label
                        style={{
                          display: "block",
                          fontSize: 13,
                          fontWeight: 600,
                          color: col.text,
                          marginBottom: 6,
                        }}
                      >
                        Email Address{" "}
                        <span style={{ color: col.primary }}>*</span>
                      </label>
                      <input
                        className="cc-input"
                        type="email"
                        placeholder="you@email.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData((f) => ({ ...f, email: e.target.value }))
                        }
                        style={{
                          width: "100%",
                          padding: "13px 16px",
                          borderRadius: 12,
                          border: `1.5px solid ${col.borderLight}`,
                          fontSize: 14,
                          color: col.text,
                          background: col.bg,
                          boxSizing: "border-box",
                        }}
                      />
                    </div>
                    <div>
                      <label
                        style={{
                          display: "block",
                          fontSize: 13,
                          fontWeight: 600,
                          color: col.text,
                          marginBottom: 6,
                        }}
                      >
                        Phone Number
                      </label>
                      <input
                        className="cc-input"
                        type="tel"
                        placeholder="04xx xxx xxx"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData((f) => ({ ...f, phone: e.target.value }))
                        }
                        style={{
                          width: "100%",
                          padding: "13px 16px",
                          borderRadius: 12,
                          border: `1.5px solid ${col.borderLight}`,
                          fontSize: 14,
                          color: col.text,
                          background: col.bg,
                          boxSizing: "border-box",
                        }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2 FIELDS */}
              {formStep === 2 && (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1.2rem",
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: 13,
                        fontWeight: 600,
                        color: col.text,
                        marginBottom: 6,
                      }}
                    >
                      What support do you need?{" "}
                      <span style={{ color: col.primary }}>*</span>
                    </label>
                    <select
                      className="cc-select"
                      value={formData.support}
                      onChange={(e) =>
                        setFormData((f) => ({ ...f, support: e.target.value }))
                      }
                      style={{
                        width: "100%",
                        padding: "13px 16px",
                        borderRadius: 12,
                        border: `1.5px solid ${col.borderLight}`,
                        fontSize: 14,
                        color: formData.support ? col.text : col.textLight,
                        background: col.bg,
                        boxSizing: "border-box",
                        cursor: "pointer",
                      }}
                    >
                      <option value="" disabled>
                        Select your support need…
                      </option>
                      <option value="disability">Disability support</option>
                      <option value="nursing">In-home nursing care</option>
                      <option value="family">Family care guidance</option>
                      <option value="navigation">
                        Service navigation / NDIS
                      </option>
                      <option value="allied">Allied health services</option>
                      <option value="other">Something else</option>
                    </select>
                  </div>
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: 13,
                        fontWeight: 600,
                        color: col.text,
                        marginBottom: 6,
                      }}
                    >
                      Preferred service{" "}
                      <span style={{ color: col.primary }}>*</span>
                    </label>
                    <select
                      className="cc-select"
                      value={formData.service}
                      onChange={(e) =>
                        setFormData((f) => ({ ...f, service: e.target.value }))
                      }
                      style={{
                        width: "100%",
                        padding: "13px 16px",
                        borderRadius: 12,
                        border: `1.5px solid ${col.borderLight}`,
                        fontSize: 14,
                        color: formData.service ? col.text : col.textLight,
                        background: col.bg,
                        boxSizing: "border-box",
                        cursor: "pointer",
                      }}
                    >
                      <option value="" disabled>
                        Select a preferred service…
                      </option>
                      <option value="in-home">In-Home Care</option>
                      <option value="nursing">Community Nursing</option>
                      <option value="coordination">Support Coordination</option>
                      <option value="allied">Allied Health Services</option>
                      <option value="navigation">Care Navigation</option>
                      <option value="sil">
                        Supported Independent Living (SIL)
                      </option>
                    </select>
                  </div>
                  {/* Urgency selector */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: 13,
                        fontWeight: 600,
                        color: col.text,
                        marginBottom: 10,
                      }}
                    >
                      How soon do you need support?
                    </label>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {[
                        "As soon as possible",
                        "Within a month",
                        "I'm just exploring",
                      ].map((opt) => (
                        <button
                          key={opt}
                          onClick={() =>
                            setFormData((f) => ({ ...f, urgency: opt }))
                          }
                          style={{
                            padding: "8px 16px",
                            borderRadius: 50,
                            fontSize: 12.5,
                            fontWeight: 500,
                            cursor: "pointer",
                            fontFamily: "inherit",
                            background:
                              formData.urgency === opt
                                ? col.primary
                                : "transparent",
                            color:
                              formData.urgency === opt
                                ? col.white
                                : col.textMuted,
                            border: `1.5px solid ${formData.urgency === opt ? col.primary : col.border}`,
                            transition: "all .2s",
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3 REVIEW */}
              {formStep === 3 && (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.8rem",
                  }}
                >
                  <p
                    style={{
                      fontSize: 14,
                      color: col.textMuted,
                      margin: "0 0 0.5rem",
                      lineHeight: 1.7,
                    }}
                  >
                    Please review your details before submitting. Our team will
                    be in touch within 24 hours.
                  </p>
                  {[
                    { label: "Full Name", val: formData.fullName || "—" },
                    { label: "Email", val: formData.email || "—" },
                    { label: "Phone", val: formData.phone || "—" },
                    { label: "Support Need", val: formData.support || "—" },
                    { label: "Service", val: formData.service || "—" },
                  ].map(({ label, val }) => (
                    <div
                      key={label}
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        padding: "10px 14px",
                        background: col.bg,
                        borderRadius: 10,
                        border: `1px solid ${col.borderLight}`,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: 600,
                          color: col.textLight,
                          minWidth: 110,
                          textTransform: "uppercase",
                          letterSpacing: "0.04em",
                        }}
                      >
                        {label}
                      </span>
                      <span
                        style={{
                          fontSize: 14,
                          color: col.navy,
                          fontWeight: 500,
                        }}
                      >
                        {val}
                      </span>
                    </div>
                  ))}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      marginTop: 8,
                      padding: "12px 14px",
                      background: col.primaryLight,
                      borderRadius: 10,
                      border: `1px solid ${col.primaryMid}`,
                    }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={col.primary}
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    <span
                      style={{
                        fontSize: 12.5,
                        color: col.primaryDark,
                        fontWeight: 500,
                      }}
                    >
                      Your information is securely encrypted and will never be
                      shared without your consent.
                    </span>
                  </div>
                </div>
              )}

              {/* Navigation buttons */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: "2rem",
                  paddingTop: "1.5rem",
                  borderTop: `1px solid ${col.borderLight}`,
                }}
              >
                <button
                  onClick={() => setFormStep((s) => Math.max(1, s - 1))}
                  style={{
                    visibility: formStep === 1 ? "hidden" : "visible",
                    background: "transparent",
                    color: col.textMuted,
                    border: `1.5px solid ${col.border}`,
                    padding: "11px 22px",
                    borderRadius: 50,
                    fontSize: 14,
                    fontWeight: 500,
                    cursor: "pointer",
                    fontFamily: "inherit",
                    display: "flex",
                    alignItems: "center",
                    gap: 7,
                    transition: "border-color .2s, color .2s",
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M19 12H5" />
                    <path d="M11 18l-6-6 6-6" />
                  </svg>
                  Back
                </button>

                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {/* Step dots */}
                  {[1, 2, 3].map((s) => (
                    <div
                      key={s}
                      style={{
                        width: s === formStep ? 20 : 6,
                        height: 6,
                        borderRadius: 3,
                        transition: "width .3s,background .3s",
                        background:
                          s === formStep
                            ? col.primary
                            : s < formStep
                              ? col.primaryMid
                              : col.borderLight,
                      }}
                    />
                  ))}
                </div>

                {formStep < 3 ? (
                  <button
                    className="form-submit"
                    onClick={() => setFormStep((s) => Math.min(3, s + 1))}
                    style={{
                      background: col.primary,
                      color: col.white,
                      border: "none",
                      padding: "13px 28px",
                      borderRadius: 50,
                      fontSize: 15,
                      fontWeight: 600,
                      cursor: "pointer",
                      fontFamily: "inherit",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      boxShadow: "0 4px 20px rgba(26,168,123,.3)",
                    }}
                  >
                    Continue
                    <Icons.Arrow size={15} color="white" />
                  </button>
                ) : (
                  <button
                    className="form-submit"
                    onClick={() => setSubmitted(true)}
                    style={{
                      background: col.primary,
                      color: col.white,
                      border: "none",
                      padding: "13px 28px",
                      borderRadius: 50,
                      fontSize: 15,
                      fontWeight: 600,
                      cursor: "pointer",
                      fontFamily: "inherit",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      boxShadow: "0 4px 20px rgba(26,168,123,.3)",
                    }}
                  >
                    Submit & Continue
                    <Icons.Arrow size={15} color="white" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Success state */
            <div
              className="form-success"
              style={{
                background: col.white,
                borderRadius: 24,
                padding: "3.5rem 2.5rem",
                textAlign: "center",
                boxShadow: "0 24px 60px rgba(0,0,0,0.25)",
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: "50%",
                  background: col.primaryLight,
                  border: `2px solid ${col.primaryMid}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 1.5rem",
                }}
              >
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={col.primary}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3
                style={{
                  fontFamily: "'DM Serif Display',serif",
                  fontSize: 24,
                  fontWeight: 400,
                  color: col.navy,
                  margin: "0 0 0.8rem",
                }}
              >
                You're on your way!
              </h3>
              <p
                style={{
                  fontSize: 15,
                  color: col.textMuted,
                  lineHeight: 1.75,
                  maxWidth: 400,
                  margin: "0 auto 1.8rem",
                }}
              >
                Thank you,{" "}
                <strong style={{ color: col.navy }}>
                  {formData.fullName || "there"}
                </strong>
                . One of our care coordinators will reach out within 24 hours to
                discuss your needs.
              </p>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: col.primaryLight,
                  border: `1px solid ${col.primaryMid}`,
                  borderRadius: 50,
                  padding: "8px 18px",
                  fontSize: 13,
                  fontWeight: 600,
                  color: col.primaryDark,
                }}
              >
                <span>📩</span> Check your inbox for a confirmation email
              </div>
            </div>
          )}

          {/* Footer trust row */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "2rem",
              marginTop: "1.8rem",
              flexWrap: "wrap",
            }}
          >
            {[
              "No obligation, cancel anytime",
              "Secure & encrypted",
              "Response within 24 hours",
            ].map((t) => (
              <div
                key={t}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12,
                  color: "rgba(165,213,199,0.9)",
                  fontWeight: 500,
                }}
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={col.primary}
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {t}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ WHY CHOOSE US — BENEFITS ════════════════════════════ */}
      <section
        style={{
          background: col.bg,
          padding: sectionPadding,
          borderTop: `1px solid ${col.borderLight}`,
        }}
      >
        <div
          {...getRevealProps("benefits", "up", 40)}
          style={{ maxWidth: 1200, margin: "0 auto" }}
        >
          {/* Header + side graphic */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
              gap: "5rem",
              alignItems: "center",
              marginBottom: "4rem",
            }}
          >
            <div>
              <SectionPill>Our Difference</SectionPill>
              <h2
                style={{
                  fontFamily: "'DM Serif Display',serif",
                  fontSize: "clamp(1.8rem,2.8vw,2.6rem)",
                  fontWeight: 400,
                  color: col.navy,
                  margin: "0 0 1.2rem",
                  lineHeight: 1.18,
                }}
              >
                Why Choose
                <br />
                <em style={{ color: col.primary, fontStyle: "italic" }}>
                  Continuity Care
                </em>
              </h2>
              <p
                style={{
                  fontSize: 15.5,
                  color: col.textMuted,
                  lineHeight: 1.78,
                  margin: "0 0 2rem",
                  maxWidth: 440,
                }}
              >
                We're not just a care provider—we're your partner in building a
                life that feels full, independent, and meaningful. Here's what
                sets us apart.
              </p>
              {/* Mini stats row */}
              <div style={{ display: "flex", gap: "2rem" }}>
                {[
                  ["2,400+", "Clients helped"],
                  ["98%", "Satisfaction rate"],
                  ["48hr", "Response time"],
                ].map(([num, lbl]) => (
                  <div key={lbl}>
                    <div
                      style={{
                        fontFamily: "'DM Serif Display',serif",
                        fontSize: 26,
                        fontWeight: 400,
                        color: col.primary,
                        lineHeight: 1,
                      }}
                    >
                      {num}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: col.textLight,
                        marginTop: 3,
                        fontWeight: 500,
                      }}
                    >
                      {lbl}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Right: decorative quote card */}
            <div style={{ position: "relative" }}>
              <div
                style={{
                  background: col.white,
                  borderRadius: 24,
                  padding: "2rem 2.2rem",
                  border: `1px solid ${col.borderLight}`,
                  boxShadow: "0 8px 36px rgba(10,46,36,.08)",
                }}
              >
                <div style={{ display: "flex", gap: 4, marginBottom: "1rem" }}>
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="#f0a500"
                      stroke="none"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>
                <p
                  style={{
                    fontFamily: "'DM Serif Display',serif",
                    fontSize: 18,
                    fontStyle: "italic",
                    color: col.navy,
                    lineHeight: 1.6,
                    margin: "0 0 1.2rem",
                  }}
                >
                  "Continuity Care changed everything for our family. Mum
                  finally has the support she needs, and we finally have peace
                  of mind."
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      background: `linear-gradient(135deg,${col.primaryLight},${col.primaryMid})`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 15,
                      fontWeight: 700,
                      color: col.primary,
                    }}
                  >
                    JT
                  </div>
                  <div>
                    <div
                      style={{ fontSize: 13, fontWeight: 700, color: col.navy }}
                    >
                      James T.
                    </div>
                    <div style={{ fontSize: 12, color: col.textLight }}>
                      Family carer, Sydney
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating badge */}
              <div
                style={{
                  position: "absolute",
                  bottom: -18,
                  left: -20,
                  background: col.primary,
                  color: col.white,
                  borderRadius: 14,
                  padding: "10px 16px",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  boxShadow: "0 6px 20px rgba(26,168,123,.35)",
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                </svg>
                NDIS Registered Provider
              </div>
            </div>
          </div>

          {/* 4 benefit cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile
                ? "1fr"
                : isTablet
                  ? "repeat(2,1fr)"
                  : "repeat(4,1fr)",
              gap: "1.5rem",
            }}
          >
            {BENEFITS.map(
              ({ icon, label, desc, stat, statLabel, bg, accent }, i) => (
                <div
                  key={i}
                  className={`ben-card cc-reveal cc-reveal-up${revealedSections["benefits"] ? " is-visible" : ""}`}
                  style={{
                    "--reveal-delay": `${100 + i * 80}ms`,
                    background: col.white,
                    borderRadius: 20,
                    padding: "1.8rem",
                    border: `1.5px solid ${col.borderLight}`,
                    boxShadow: "0 2px 14px rgba(10,46,36,.05)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                  }}
                >
                  {/* Icon circle */}
                  <div
                    className="ben-icon-wrap"
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 16,
                      background: bg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      border: `1.5px solid ${accent}22`,
                      color: accent,
                    }}
                  >
                    <div
                      className="ben-icon-svg"
                      style={{ color: accent, display: "flex" }}
                    >
                      {icon}
                    </div>
                  </div>

                  <div>
                    <h3
                      style={{
                        fontFamily: "'DM Serif Display',serif",
                        fontSize: 17,
                        fontWeight: 400,
                        color: col.navy,
                        margin: "0 0 0.5rem",
                        lineHeight: 1.35,
                      }}
                    >
                      {label}
                    </h3>
                    <p
                      style={{
                        fontSize: 13.5,
                        color: col.textMuted,
                        lineHeight: 1.72,
                        margin: 0,
                      }}
                    >
                      {desc}
                    </p>
                  </div>

                  {/* Stat chip */}
                  <div
                    style={{
                      marginTop: "auto",
                      display: "inline-flex",
                      alignItems: "baseline",
                      gap: 6,
                      background: bg,
                      borderRadius: 10,
                      padding: "8px 14px",
                      border: `1px solid ${accent}22`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'DM Serif Display',serif",
                        fontSize: 20,
                        color: accent,
                        lineHeight: 1,
                      }}
                    >
                      {stat}
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        color: accent,
                        fontWeight: 600,
                        opacity: 0.8,
                      }}
                    >
                      {statLabel}
                    </span>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ══ FAQ ══════════════════════════════════════════════════ */}
      <section
        style={{
          background: col.white,
          borderTop: `1px solid ${col.borderLight}`,
          padding: sectionPadding,
        }}
      >
        <div
          {...getRevealProps("faq", "up", 40)}
          style={{ maxWidth: 860, margin: "0 auto" }}
        >
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <SectionPill>Got Questions?</SectionPill>
            <h2
              style={{
                fontFamily: "'DM Serif Display',serif",
                fontSize: "clamp(1.8rem,2.8vw,2.5rem)",
                fontWeight: 400,
                color: col.navy,
                margin: "0 0 1rem",
                lineHeight: 1.2,
              }}
            >
              Frequently Asked Questions
            </h2>
            <p
              style={{
                fontSize: 15.5,
                color: col.textMuted,
                maxWidth: 500,
                margin: "0 auto",
                lineHeight: 1.75,
              }}
            >
              Everything you need to know before getting started. Can't find
              your answer?{" "}
              <span
                style={{
                  color: col.primary,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Contact our team
              </span>
              .
            </p>
          </div>

          {/* Accordion */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}
          >
            {FAQ_ITEMS.map(({ q, a }, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={i}
                  className={`faq-item cc-reveal cc-reveal-up${revealedSections["faq"] ? " is-visible" : ""}`}
                  style={{
                    "--reveal-delay": `${80 + i * 70}ms`,
                    background: isOpen ? col.bg : col.white,
                    border: `1.5px solid ${isOpen ? col.primary : col.borderLight}`,
                    borderRadius: 16,
                    boxShadow: isOpen
                      ? `0 4px 20px rgba(26,168,123,.1)`
                      : "0 1px 6px rgba(10,46,36,.04)",
                    overflow: "hidden",
                    transition:
                      "border-color .25s,box-shadow .25s,background .25s",
                  }}
                >
                  {/* Trigger row */}
                  <div
                    className="faq-trigger"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "1.3rem 1.6rem",
                      gap: "1rem",
                    }}
                  >
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 14 }}
                    >
                      {/* Number badge */}
                      <div
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: "50%",
                          flexShrink: 0,
                          background: isOpen ? col.primary : col.primaryLight,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transition: "background .25s",
                        }}
                      >
                        <span
                          style={{
                            fontSize: 12,
                            fontWeight: 700,
                            color: isOpen ? col.white : col.primary,
                          }}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <span
                        style={{
                          fontSize: 15.5,
                          fontWeight: 600,
                          color: col.navy,
                          lineHeight: 1.3,
                        }}
                      >
                        {q}
                      </span>
                    </div>
                    {/* Chevron */}
                    <div
                      className="faq-chevron"
                      style={{
                        flexShrink: 0,
                        width: 32,
                        height: 32,
                        borderRadius: "50%",
                        background: isOpen ? col.primaryLight : col.bg,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        border: `1px solid ${isOpen ? col.primaryMid : col.borderLight}`,
                        transition:
                          "transform .3s cubic-bezier(.22,1,.36,1),background .25s,border-color .25s",
                      }}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={isOpen ? col.primary : col.textLight}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </div>
                  </div>

                  {/* Answer body */}
                  <div
                    className="faq-body"
                    style={{
                      maxHeight: isOpen ? 300 : 0,
                      opacity: isOpen ? 1 : 0,
                      transition:
                        "max-height .38s cubic-bezier(.22,1,.36,1), opacity .28s ease",
                    }}
                  >
                    <div style={{ padding: "0 1.6rem 1.4rem 4rem" }}>
                      {/* Divider */}
                      <div
                        style={{
                          height: 1,
                          background: col.borderLight,
                          marginBottom: "1rem",
                        }}
                      />
                      <p
                        style={{
                          fontSize: 14.5,
                          color: col.textMuted,
                          lineHeight: 1.8,
                          margin: 0,
                        }}
                      >
                        {a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Still have questions CTA */}
          <div
            style={{
              textAlign: "center",
              marginTop: "3rem",
              background: col.primaryLight,
              borderRadius: 20,
              padding: "2rem 2.5rem",
              border: `1px solid ${col.primaryMid}`,
            }}
          >
            <div
              style={{
                fontFamily: "'DM Serif Display',serif",
                fontSize: 20,
                color: col.navy,
                marginBottom: "0.6rem",
              }}
            >
              Still have questions?
            </div>
            <p
              style={{
                fontSize: 14,
                color: col.textMuted,
                margin: "0 0 1.4rem",
                lineHeight: 1.7,
              }}
            >
              Our friendly team is here to help. Reach out anytime—no question
              is too small.
            </p>
            <div
              style={{
                display: "flex",
                gap: "1rem",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <button
                style={{
                  background: col.primary,
                  color: col.white,
                  border: "none",
                  padding: "12px 26px",
                  borderRadius: 50,
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  boxShadow: "0 4px 18px rgba(26,168,123,.28)",
                  transition: "background .2s, transform .15s",
                }}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 10 19.79 19.79 0 0 1 1.63 1.4 2 2 0 0 1 3.6 0h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 7.91a16 16 0 0 0 6 6l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Call 1300 000 000
              </button>
              <button
                style={{
                  background: "transparent",
                  color: col.primary,
                  border: `1.5px solid ${col.primary}`,
                  padding: "11px 24px",
                  borderRadius: 50,
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  transition: "background .2s, color .2s",
                }}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={col.primary}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                Send us a message
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ══ CLOSING CTA ══════════════════════════════════════════ */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          background: `linear-gradient(145deg, #0d4d38 0%, ${col.primaryDark} 40%, #0a3d2c 100%)`,
          padding: isMobile
            ? "4.5rem 1rem"
            : isTablet
              ? "5rem 1.5rem"
              : "6rem 3rem",
        }}
      >
        {/* Animated background blobs */}
        <div
          className="cta-blob1"
          style={{
            position: "absolute",
            top: -60,
            left: -60,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "rgba(26,168,123,0.18)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />
        <div
          className="cta-blob2"
          style={{
            position: "absolute",
            bottom: -80,
            right: -80,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "rgba(26,168,123,0.12)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            width: 600,
            height: 600,
            background:
              "radial-gradient(circle, rgba(26,168,123,0.1) 0%, transparent 65%)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* Decorative dots grid */}
        <div
          style={{
            position: "absolute",
            top: 30,
            right: 120,
            opacity: 0.2,
            pointerEvents: "none",
            zIndex: 0,
          }}
        >
          {[...Array(4)].map((_, r) => (
            <div key={r} style={{ display: "flex", gap: 16, marginBottom: 16 }}>
              {[...Array(5)].map((_, c) => (
                <div
                  key={c}
                  style={{
                    width: 4,
                    height: 4,
                    borderRadius: "50%",
                    background: col.primaryLight,
                  }}
                />
              ))}
            </div>
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 30,
            left: 120,
            opacity: 0.15,
            pointerEvents: "none",
            zIndex: 0,
          }}
        >
          {[...Array(3)].map((_, r) => (
            <div key={r} style={{ display: "flex", gap: 16, marginBottom: 16 }}>
              {[...Array(4)].map((_, c) => (
                <div
                  key={c}
                  style={{
                    width: 4,
                    height: 4,
                    borderRadius: "50%",
                    background: col.primaryLight,
                  }}
                />
              ))}
            </div>
          ))}
        </div>

        <div
          {...getRevealProps("closing-cta", "zoom", 40)}
          style={{
            maxWidth: 780,
            margin: "0 auto",
            textAlign: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Eyebrow pill */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              marginBottom: "1.8rem",
              background: "rgba(26,168,123,0.2)",
              border: "1px solid rgba(26,168,123,0.4)",
              borderRadius: 50,
              padding: "6px 16px",
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                background: col.primary,
                borderRadius: "50%",
                animation: "pulseDot 2s ease-in-out infinite",
              }}
            />
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#9fdfca",
              }}
            >
              Your Care Starts Here
            </span>
          </div>

          {/* Headline */}
          <h2
            style={{
              fontFamily: "'DM Serif Display',serif",
              fontSize: "clamp(2.2rem,4vw,3.4rem)",
              fontWeight: 400,
              color: col.white,
              margin: "0 0 1.2rem",
              lineHeight: 1.12,
              letterSpacing: "-0.01em",
            }}
          >
            Ready to Find the{" "}
            <em style={{ color: "#6ddbb4", fontStyle: "italic" }}>
              Right Support?
            </em>
          </h2>

          {/* Subtext */}
          <p
            style={{
              fontSize: 17,
              color: "#a5d5c7",
              lineHeight: 1.75,
              maxWidth: 520,
              margin: "0 auto 2.6rem",
            }}
          >
            Start your journey today and let us guide you to the care you need.
            Compassionate, personalised, and always on your side.
          </p>

          {/* Buttons */}
          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              alignItems: "center",
              flexWrap: "wrap",
              marginBottom: "3rem",
            }}
          >
            <button
              className="cta-main-btn"
              style={{
                background: col.primary,
                color: col.white,
                border: "none",
                padding: "17px 36px",
                borderRadius: 50,
                fontSize: 16,
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "inherit",
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                boxShadow: "0 8px 32px rgba(26,168,123,.4)",
                letterSpacing: "0.01em",
              }}
            >
              Start Your Care Journey
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="M13 6l6 6-6 6" />
              </svg>
            </button>
            <button
              className="cta-sec-btn"
              style={{
                background: "rgba(255,255,255,0.08)",
                color: col.white,
                border: "1.5px solid rgba(255,255,255,0.3)",
                padding: "16px 28px",
                borderRadius: 50,
                fontSize: 15,
                fontWeight: 500,
                cursor: "pointer",
                fontFamily: "inherit",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 10 19.79 19.79 0 0 1 1.63 1.4 2 2 0 0 1 3.6 0h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 7.91a16 16 0 0 0 6 6l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              Call 1300 000 000
            </button>
          </div>

          {/* Trust chips row */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "1.5rem",
              flexWrap: "wrap",
            }}
          >
            {[
              { icon: "🔒", label: "No obligation" },
              { icon: "⚡", label: "Response within 24 hrs" },
              { icon: "🛡", label: "NDIS registered" },
              { icon: "💚", label: "Serving all of Australia" },
            ].map(({ icon, label }) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 12.5,
                  color: "rgba(165,213,199,0.85)",
                  fontWeight: 500,
                }}
              >
                <span style={{ fontSize: 14 }}>{icon}</span>
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FOOTER ═══════════════════════════════════════════════ */}
      <footer style={{ background: "#06201a", borderTop: "1px solid #0f3328" }}>
        {/* Main footer body */}
        <div
          {...getRevealProps("footer", "up", 40)}
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: footerPadding,
            display: "grid",
            gridTemplateColumns: isMobile
              ? "1fr"
              : isTablet
                ? "repeat(2,1fr)"
                : "2fr 1fr 1fr 1.4fr",
            gap: isMobile ? "2rem" : "3rem",
          }}
        >
          {/* Col 1 — Brand */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: "1.2rem",
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 11,
                  background: `linear-gradient(135deg,${col.primary},${col.primaryDark})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </div>
              <div>
                <div
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    color: col.white,
                    letterSpacing: "-0.01em",
                  }}
                >
                  Continuity Care
                </div>
                <div
                  style={{
                    fontSize: 10,
                    color: "#4a8070",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  NDIS Registered Provider
                </div>
              </div>
            </div>

            <p
              style={{
                fontSize: 13.5,
                color: "#5a8a7a",
                lineHeight: 1.78,
                maxWidth: 280,
                margin: "0 0 1.5rem",
              }}
            >
              Compassionate, person-centred care services across Australia.
              Supporting individuals, families, and communities to live their
              best lives.
            </p>

            {/* Social icons */}
            <div style={{ display: "flex", gap: 8 }}>
              {[
                /* Facebook */
                "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
                /* LinkedIn */
                "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z",
                /* Instagram path placeholder — circle only */
                null,
              ].map((d, i) => (
                <div
                  key={i}
                  className="footer-social"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 9,
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  {i === 2 ? (
                    /* Instagram icon */
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#5a8a7a"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle
                        cx="17.5"
                        cy="6.5"
                        r="0.5"
                        fill="#5a8a7a"
                        stroke="none"
                      />
                    </svg>
                  ) : (
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#5a8a7a"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={d} />
                      {i === 1 && <circle cx="4" cy="4" r="2" />}
                    </svg>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Col 2 — Services */}
          <div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#3a6858",
                marginBottom: "1.2rem",
              }}
            >
              Services
            </div>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: "0.7rem",
              }}
            >
              {[
                "In-Home Care",
                "Community Nursing",
                "Support Coordination",
                "Allied Health",
                "Care Navigation",
                "Supported Independent Living",
              ].map((s) => (
                <li key={s}>
                  <span
                    className="footer-link"
                    style={{
                      fontSize: 13.5,
                      color: "#5a8a7a",
                      textDecoration: "none",
                    }}
                  >
                    {s}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Company */}
          <div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#3a6858",
                marginBottom: "1.2rem",
              }}
            >
              Company
            </div>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: "0.7rem",
              }}
            >
              {[
                "About Us",
                "How It Works",
                "Who We Help",
                "Testimonials",
                "Careers",
                "Contact Us",
              ].map((l) => (
                <li key={l}>
                  <span
                    className="footer-link"
                    style={{
                      fontSize: 13.5,
                      color: "#5a8a7a",
                      textDecoration: "none",
                    }}
                  >
                    {l}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#3a6858",
                marginBottom: "1.2rem",
              }}
            >
              Get in Touch
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              {[
                {
                  icon: (
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={col.primary}
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 10 19.79 19.79 0 0 1 1.63 1.4 2 2 0 0 1 3.6 0h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 7.91a16 16 0 0 0 6 6l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  ),
                  label: "Phone",
                  val: "1300 000 000",
                },
                {
                  icon: (
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={col.primary}
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  ),
                  label: "Email",
                  val: "hello@continuitycare.com.au",
                },
                {
                  icon: (
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={col.primary}
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  ),
                  label: "Location",
                  val: "Serving all of Australia",
                },
              ].map(({ icon, label, val }) => (
                <div
                  key={label}
                  style={{ display: "flex", alignItems: "flex-start", gap: 10 }}
                >
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 8,
                      background: "rgba(26,168,123,0.12)",
                      border: "1px solid rgba(26,168,123,0.2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      marginTop: 1,
                    }}
                  >
                    {icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        letterSpacing: "0.05em",
                        textTransform: "uppercase",
                        color: "#3a6858",
                        marginBottom: 2,
                      }}
                    >
                      {label}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        color: "#7ab5a5",
                        lineHeight: 1.5,
                      }}
                    >
                      {val}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA button in footer */}
            <button
              style={{
                marginTop: "1.5rem",
                background: col.primary,
                color: col.white,
                border: "none",
                padding: "11px 22px",
                borderRadius: 50,
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "inherit",
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 7,
                boxShadow: "0 4px 18px rgba(26,168,123,.3)",
                transition: "background .2s",
              }}
            >
              Start Your Journey
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: containerInlinePadding,
          }}
        >
          <div style={{ height: 1, background: "rgba(255,255,255,0.06)" }} />
        </div>

        {/* Bottom bar */}
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: bottomBarPadding,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div style={{ fontSize: 12.5, color: "#3a6858" }}>
            © {new Date().getFullYear()} Continuity Care Pty Ltd. All rights
            reserved. &nbsp;ABN 00 000 000 000
          </div>
          <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
            {[
              "Privacy Policy",
              "Terms of Service",
              "Accessibility",
              "Complaints Policy",
            ].map((l) => (
              <span
                key={l}
                className="footer-link"
                style={{
                  fontSize: 12,
                  color: "#3a6858",
                  textDecoration: "none",
                  cursor: "pointer",
                }}
              >
                {l}
              </span>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontSize: 12,
              color: "#2e5547",
            }}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke={col.primary}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
            </svg>
            NDIS Registered · Provider #000000000
          </div>
        </div>
      </footer>
    </div>
  );
}
