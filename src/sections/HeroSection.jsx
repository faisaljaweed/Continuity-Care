import { useEffect, useState } from "react";
import colors from "../constants/colors";
import Icons from "../components/icons/Icons";
import CareIllustration from "../illustrations/CareIllustration";

export default function HeroSection() {
  const [hovP, setHovP] = useState(false);
  const [hovS, setHovS] = useState(false);
  const [visible, setVisible] = useState(false);

  const HERO_BADGES = [
    { IconComp: Icons.Shield, label: "Professional Care" },
    { IconComp: Icons.Users, label: "Personalised Support" },
    { IconComp: Icons.Check, label: "Trusted Services" },
    { IconComp: Icons.Home, label: "In-Home Services" },
  ];

  useEffect(() => {
    setTimeout(() => setVisible(true), 60);
  }, []);

  if (!visible) return null;

  return (
    <section
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        alignItems: "center",
        gap: "3rem",
        maxWidth: 1200,
        margin: "0 auto",
        padding: "5rem 3rem 4rem",
      }}
    >
      <div>
        <h1
          style={{
            fontSize: "clamp(2rem,3.2vw,3rem)",
            color: colors.navy,
            lineHeight: 1.16,
          }}
        >
          Compassionate Care That Helps You{" "}
          <em style={{ color: colors.primary }}>Live Independently</em>
        </h1>

        <p style={{ fontSize: 16, color: colors.textMuted, lineHeight: 1.78 }}>
          We support individuals and families with disability care, in-home
          services, nursing, and care coordination.
        </p>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <button
            onMouseEnter={() => setHovP(true)}
            onMouseLeave={() => setHovP(false)}
            style={{
              background: hovP ? colors.primaryDark : colors.primary,
              color: colors.white,
              border: "none",
              padding: "14px 28px",
              borderRadius: 50,
              cursor: "pointer",
            }}
          >
            Start Your Care Journey
          </button>

          <button
            onMouseEnter={() => setHovS(true)}
            onMouseLeave={() => setHovS(false)}
            style={{
              background: hovS ? colors.primaryLight : "transparent",
              color: colors.navyMid,
              border: `1.5px solid ${hovS ? colors.primary : colors.border}`,
              padding: "13px 24px",
              borderRadius: 50,
              cursor: "pointer",
            }}
          >
            Talk to Our Team
          </button>
        </div>

        <div
          style={{
            display: "flex",
            gap: "0.8rem",
            flexWrap: "wrap",
            marginTop: "1.5rem",
          }}
        >
          {HERO_BADGES.map(({ IconComp, label }) => (
            <div
              key={label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                background: colors.white,
                border: `1px solid ${colors.borderLight}`,
                borderRadius: 50,
                padding: "7px 14px",
                fontSize: 12.5,
              }}
            >
              <IconComp size={11} />
              {label}
            </div>
          ))}
        </div>
      </div>

      <div>
        <CareIllustration />
      </div>
    </section>
  );
}
