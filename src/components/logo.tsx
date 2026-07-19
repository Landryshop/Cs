import Link from "next/link";

export function Logo({
  variant = "dark",
  className = "",
  logoUrl,
  name,
}: {
  variant?: "dark" | "light";
  className?: string;
  logoUrl?: string | null;
  name?: string | null;
}) {
  const textColor = variant === "light" ? "text-white" : "text-navy";

  if (logoUrl) {
    return (
      <Link href="/" className={`flex items-center gap-2 ${className}`}>
        {/* Custom uploaded logo; dimensions unknown, use auto width. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoUrl}
          alt={name || "Logo"}
          className="h-11 w-auto object-contain"
        />
      </Link>
    );
  }

  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`}>
      <LogoMark className="h-11 w-11" />
      <div className="leading-none">
        <div
          className={`font-heading text-lg font-extrabold tracking-tight ${textColor}`}
        >
          {name || "COMPUTING"}
        </div>
        <div className="font-heading text-[11px] font-semibold tracking-[0.25em]">
          <span className="text-brand-light">SERVICES </span>
          <span className="text-brand-orange">SARL</span>
        </div>
      </div>
    </Link>
  );
}

export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="csBlue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2f7de1" />
          <stop offset="100%" stopColor="#1857a4" />
        </linearGradient>
        <linearGradient id="csSilver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#c7d2e0" />
        </linearGradient>
      </defs>
      <circle
        cx="26"
        cy="32"
        r="20"
        fill="none"
        stroke="#173a6b"
        strokeWidth="1.5"
      />
      <circle cx="26" cy="32" r="20" fill="#0b1f44" opacity="0.15" />
      <path
        d="M40 22a13 13 0 1 0 0 20"
        fill="none"
        stroke="url(#csBlue)"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M40 24c6 0 10 3 10 8s-4 8-10 8"
        fill="none"
        stroke="url(#csSilver)"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <circle cx="52" cy="18" r="3" fill="#f26a21" />
    </svg>
  );
}
