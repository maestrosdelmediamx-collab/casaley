export function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="160"
      height="40"
      viewBox="0 0 160 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Casa Ley Media"
    >
      <text
        x="0"
        y="25"
        fontFamily="Inter, sans-serif"
        fontSize="24"
        fontWeight="bold"
        fill="hsl(var(--primary))"
      >
        Casa Ley
      </text>
      <text
        x="108"
        y="25"
        fontFamily="Inter, sans-serif"
        fontSize="24"
        fontWeight="500"
        fill="hsl(var(--foreground))"
      >
        Media
      </text>
    </svg>
  );
}
