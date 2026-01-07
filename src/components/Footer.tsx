import { Link } from "react-router-dom";

export function Footer() {
  return (
    <div className="content-stretch flex flex-col gap-4 items-center justify-center relative shrink-0 w-full">
      {/* Signature */}
      <div className="h-8 relative shrink-0">
        <p className="text-3xl font-light text-[var(--foreground)]" style={{ fontFamily: 'Caveat, cursive', fontWeight: 400 }}>Rohit</p>
      </div>

      {/* Footer Note */}
      <div className="content-stretch flex gap-1 items-center relative shrink-0 w-full">
        <p className="basis-0 font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-sm text-center text-[var(--muted)]">
          copyrights? not for you use the template link from my{' '}
          <a
            href="https://github.com/rohitquires"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium hover:text-[var(--foreground)] transition-colors underline"
          >
            github
          </a>
        </p>
      </div>
    </div>
  );
}