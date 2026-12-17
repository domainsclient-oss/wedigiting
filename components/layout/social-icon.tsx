/** Brand marks (lucide-react no longer ships brand icons). */
export function SocialIcon({ name, className }: { name: "facebook" | "x"; className?: string }) {
  if (name === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
        <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M17.8 3.5h3l-6.6 7.5 7.7 10.2h-6l-4.7-6.2-5.4 6.2h-3l7-8L2.4 3.5h6.2l4.3 5.7zm-1 15.9h1.7L7.3 5.2H5.5z" />
    </svg>
  );
}
