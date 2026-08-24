import Image from "next/image";

type LogoProps = {
  tone?: "dark" | "light";
  className?: string;
  iconSize?: number;
};

export default function Logo({ tone = "dark", className, iconSize = 30 }: LogoProps) {
  const color = tone === "dark" ? "var(--ink)" : "#ffffff";
  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "9px",
      }}
    >
      <Image
        src="/logo.png"
        alt="OneMind"
        width={iconSize}
        height={iconSize}
        style={{
          width: iconSize,
          height: iconSize,
          borderRadius: "50%",
          boxShadow: "0 0 0 1px rgba(15, 184, 163, 0.35)",
          flexShrink: 0,
        }}
        priority
      />
      <span
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: "19px",
          letterSpacing: "-0.01em",
          color,
        }}
      >
        One<span style={{ color: "var(--teal)" }}>Mind</span>
      </span>
    </span>
  );
}
