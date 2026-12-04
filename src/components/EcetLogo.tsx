export default function EcetLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label="Logo ECET"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="48" height="48" rx="10" fill="#152A48" />
      <path
        d="M24 9l12 8v16l-12 8-12-8V17l12-8z"
        fill="none"
        stroke="#3B6E9C"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M24 15l8 5.5v11l-8 5.5-8-5.5v-11l8-5.5z"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="24" r="4" fill="#3B6E9C" />
    </svg>
  );
}
