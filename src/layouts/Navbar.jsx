import { useState } from "react";
import Icons from "../components/icons/Icons";
import colors from "../constants/colors";

export default function Navbar() {
  const [hovNav, setHovNav] = useState(null);
  const [hovNC, setHovNC] = useState(false);

  const NAV_ITEMS = ["Services", "About", "NDIS", "Locations", "Contact"];

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "1rem 3rem",
        background: colors.white,
        borderBottom: `1px solid ${colors.borderLight}`,
        position: "sticky",
        top: 0,
        zIndex: 100,
        boxShadow: "0 1px 12px rgba(10,46,36,.05)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 11,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: `linear-gradient(135deg,${colors.primary},${colors.primaryDark})`,
          }}
        >
          <Icons.Heart size={18} color="white" />
        </div>

        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: colors.navyMid }}>
            Continuity Care
          </div>
          <div style={{ fontSize: 10, color: colors.textLight }}>
            NDIS Registered Provider
          </div>
        </div>
      </div>

      <ul
        style={{
          display: "flex",
          gap: "2rem",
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
                color: hovNav === item ? colors.primary : colors.textMuted,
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
          background: hovNC ? colors.primaryDark : colors.primary,
          color: colors.white,
          border: "none",
          padding: "9px 22px",
          borderRadius: 50,
          fontSize: 14,
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        Get Started
      </button>
    </nav>
  );
}
