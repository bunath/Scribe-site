export function ScribeLogo({ size = 44 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Logo Martinews Scribe"
      style={{ borderRadius: size * 0.22, boxShadow: "0 7px 18px rgba(15,34,64,.25)" }}
    >
      <rect width="64" height="64" rx="14" fill="#1f3a5f" />
      <path
        d="M18 46 L30 14 L34 14 L46 46 M23 36 H41"
        stroke="#fff"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
