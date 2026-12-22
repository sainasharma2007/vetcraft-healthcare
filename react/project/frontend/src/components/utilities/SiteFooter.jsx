import React from "react";

export const GMAIL_COMPOSE =
  "https://mail.google.com/mail/?view=cm&to=vetcrafthealthcare@gmail.com";

const SiteFooter = () => {
  return (
    <footer className="border-t border-white/10 bg-ink text-muted-dark">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-6 px-5 py-11 sm:px-7">
        <div className="flex min-w-0 flex-[999_1_280px] items-center gap-3">
          <img
            src="/logo.png"
            alt=""
            width="36"
            height="36"
            className="h-9 w-9 rounded-full bg-white object-contain p-[3px]"
          />
          <div>
            <div className="font-display text-base font-bold text-bone">
              VetCraft Healthcare
            </div>
            <div className="mt-0.5 text-xs">Serving Humanity · Caring Animals</div>
          </div>
        </div>

        <a
          href={GMAIL_COMPOSE}
          target="_blank"
          rel="noreferrer"
          className="flex-shrink-0 text-[13px] text-[#cfc7bd] transition-colors hover:text-brand-light"
        >
          vetcrafthealthcare@gmail.com
        </a>

        <div className="flex-shrink-0 text-xs text-muted">
          © {new Date().getFullYear()} VetCraft Healthcare. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
