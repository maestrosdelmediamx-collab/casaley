export function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="150"
      height="30"
      viewBox="0 0 150 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Chedraui Media"
    >
      <text
        x="0"
        y="22"
        fontFamily="Inter, sans-serif"
        fontSize="20"
        fontWeight="bold"
        fill="hsl(var(--primary))"
      >
        Chedraui
      </text>
      <text
        x="95"
        y="22"
        fontFamily="Inter, sans-serif"
        fontSize="20"
        fontWeight="bold"
        fill="hsl(var(--foreground))"
      >
        Media
      </text>
    </svg>
  );
}
