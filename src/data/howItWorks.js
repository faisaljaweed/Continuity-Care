const HOW_IT_WORKS = [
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

export default HOW_IT_WORKS;
