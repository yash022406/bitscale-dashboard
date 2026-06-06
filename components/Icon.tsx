export const Icon = ({
  d,
  size = 16,
  className = "",
  fill = "none",
}: {
  d: string;
  size?: number;
  className?: string;
  fill?: string;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={fill}
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d={d} />
  </svg>
);
