import colors from "../../constants/colors";

export default function SectionPill({ children }) {
  return (
    <span
      style={{
        display: "inline-block",
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color: colors.primary,
        background: colors.primaryLight,
        padding: "4px 14px",
        borderRadius: 50,
        marginBottom: "0.9rem",
        border: `1px solid ${colors.primaryMid}`,
      }}
    >
      {children}
    </span>
  );
}
