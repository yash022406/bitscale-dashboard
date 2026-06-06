export default function Avatar({
  initials,
  bg,
  size = 26,
}: {
  initials: string;
  bg: string;
  size?: number;
}) {
  return (
    <div
      className="rounded-full flex items-center justify-center flex-shrink-0 font-semibold text-white"
      style={{
        width: size,
        height: size,
        background: bg,
        fontSize: size * 0.36,
      }}
    >
      {initials}
    </div>
  );
}
