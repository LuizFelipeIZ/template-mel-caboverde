export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <polygon points="24,2 43,13 43,35 24,46 5,35 5,13" fill="#E3A12F" />
      <polygon points="24,8 38,16 38,32 24,40 10,32 10,16" fill="none" stroke="#22170D" strokeOpacity=".25" />
      <path d="M21 19c-7-5-11 3-1 6zM27 19c7-5 11 3 1 6z" fill="#FBF8F1" />
      <rect x="20" y="18" width="8" height="15" rx="4" fill="#22170D" />
      <rect x="20" y="23" width="8" height="2.2" fill="#E3A12F" />
      <rect x="20" y="27.5" width="8" height="2.2" fill="#E3A12F" />
    </svg>
  );
}
