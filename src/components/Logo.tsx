// A small shutter. The colours come from the theme.
export function Logo() {
  return (
    <svg aria-hidden="true" width="22" height="28" viewBox="0 0 22 28">
      <rect x="1" y="1" width="20" height="26" rx="2" className="fill-paint" />
      <path d="M5 7h12M5 11h12M5 15h12M5 19h12" className="stroke-stone" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
