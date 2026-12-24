/*
 * Cookie Consent Banner
 * Slim full-width bottom bar with accept, decline, and manage preferences.
 * Persists consent state in localStorage. Shows only once until cleared.
 * Design: dark bg matching WSC footer, volt-bright accent, minimal type.
 */
import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Link } from "wouter";

import { consumeCookiePreferencesRequest, OPEN_COOKIE_PREFERENCES_EVENT, readStoredConsent, saveCookieConsent, type CookieConsentState } from "@/lib/consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const openPreferences = () => {
      consumeCookiePreferencesRequest();
      const stored = readStoredConsent();
      setAnalytics(stored?.analytics ?? false);
      setMarketing(stored?.marketing ?? false);
      setExpanded(true);
      setVisible(true);
    };
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (consumeCookiePreferencesRequest()) openPreferences();
    else if (!readStoredConsent()) timer = setTimeout(() => setVisible(true), 800);
    window.addEventListener(OPEN_COOKIE_PREFERENCES_EVENT, openPreferences);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener(OPEN_COOKIE_PREFERENCES_EVENT, openPreferences);
    };
  }, []);

  // Reserve the bar's height so it never hides the end of the footer or a
  // control reached by keyboard.
  useEffect(() => {
    const bar = barRef.current;
    if (!visible || !bar) return;
    const reserve = () => {
      document.body.style.paddingBottom = `${bar.offsetHeight}px`;
      document.documentElement.style.scrollPaddingBottom = `${bar.offsetHeight}px`;
    };
    reserve();
    const observer = new ResizeObserver(reserve);
    observer.observe(bar);
    return () => {
      observer.disconnect();
      document.body.style.paddingBottom = "";
      document.documentElement.style.scrollPaddingBottom = "";
    };
  }, [visible]);

  const dismiss = useCallback((consent: CookieConsentState) => {
    const revoked = saveCookieConsent(consent);
    setVisible(false);
    // Removing a script does not remove an initialized SDK's listeners. Start a
    // fresh document with the saved permissions after withdrawing consent.
    if (revoked) window.location.reload();
  }, []);

  const acceptAll = () => {
    dismiss({
      necessary: true,
      analytics: true,
      marketing: true,
      timestamp: new Date().toISOString(),
    });
  };

  const declineAll = () => {
    dismiss({
      necessary: true,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString(),
    });
  };

  const savePreferences = () => {
    dismiss({
      necessary: true,
      analytics,
      marketing,
      timestamp: new Date().toISOString(),
    });
  };

  if (!visible) return null;

  return (
    <div
      ref={barRef}
      role="dialog"
      aria-label="Cookie consent"
      aria-modal="false"
      className="fixed inset-x-0 bottom-0 z-[60] max-h-[100dvh] overflow-y-auto border-t border-white/[0.08] bg-dark-bg/[0.97] pb-[env(safe-area-inset-bottom)] shadow-2xl backdrop-blur-md animate-in slide-in-from-bottom duration-500"
    >
      <div className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-14">
        <div className="flex flex-wrap items-center justify-between gap-x-3 py-1.5">
          <p className="text-parchment text-[12px] leading-[1.4] sm:text-[13px]">
            We use cookies<span className="hidden sm:inline"> to improve the site and understand traffic</span>.{" "}
            <Link
              href="/policies#privacy"
              className="block w-fit text-volt-bright underline underline-offset-2 hover:text-parchment transition-colors duration-200 sm:inline"
            >
              Privacy Policy
            </Link>
          </p>

          <div className="flex items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="flex min-h-[44px] items-center gap-1 px-1.5 text-[12px] text-parchment/80 hover:text-parchment transition-colors duration-200"
              aria-expanded={expanded}
              aria-controls={expanded ? "cookie-preferences" : undefined}
            >
              Manage
              {expanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            </button>
            <button
              type="button"
              onClick={declineAll}
              className="min-h-[44px] border border-parchment/25 px-3 text-[12px] text-parchment hover:bg-parchment/10 transition-colors duration-200 sm:px-5"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={acceptAll}
              className="min-h-[44px] bg-volt-bright px-3 text-[12px] text-dark-bg hover:bg-parchment transition-colors duration-200 sm:px-5"
            >
              Accept All
            </button>
          </div>
        </div>

        {/* Expanded preferences panel */}
        {expanded && (
          <div
            id="cookie-preferences"
            className="py-4 border-t border-white/[0.06]"
          >
            <p className="mb-4 text-parchment/70 text-[12px] leading-[1.6]">
              We use cookies to improve the site and understand traffic. "Accept All" consents to analytics and marketing cookies. "Decline" keeps only the necessary ones.
            </p>
            <div className="grid grid-cols-1 gap-3 mb-6 lg:grid-cols-3">
              {/* Necessary — always on */}
              <div className="bg-dark-mid p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-parchment text-[12px] tracking-[0.1em] uppercase">Necessary</span>
                  <span className="text-volt-bright text-[12px] tracking-[0.12em] uppercase">Always On</span>
                </div>
                <p className="text-parchment/70 text-[12px] leading-[1.65]">
                  Essential cookies that enable core site functionality like navigation, security, and accessibility preferences.
                </p>
              </div>

              {/* Analytics */}
              <div className="bg-dark-mid p-5">
                <div className="flex items-center justify-between mb-3">
                  <label htmlFor="cookie-analytics" className="text-parchment text-[12px] tracking-[0.1em] uppercase cursor-pointer">
                    Analytics
                  </label>
                  <button
                    type="button"
                    id="cookie-analytics"
                    role="switch"
                    aria-checked={analytics}
                    aria-label="Allow analytics cookies"
                    onClick={() => setAnalytics(!analytics)}
                    className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${
                      analytics ? "bg-volt-bright" : "bg-parchment/20"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-parchment transition-transform duration-200 ${
                        analytics ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
                <p className="text-parchment/70 text-[12px] leading-[1.65]">
                  Help us understand how visitors use our website. Google measurement runs only when both Analytics and Marketing are on.
                </p>
              </div>

              {/* Marketing */}
              <div className="bg-dark-mid p-5">
                <div className="flex items-center justify-between mb-3">
                  <label htmlFor="cookie-marketing" className="text-parchment text-[12px] tracking-[0.1em] uppercase cursor-pointer">
                    Marketing
                  </label>
                  <button
                    type="button"
                    id="cookie-marketing"
                    role="switch"
                    aria-checked={marketing}
                    aria-label="Allow marketing cookies"
                    onClick={() => setMarketing(!marketing)}
                    className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${
                      marketing ? "bg-volt-bright" : "bg-parchment/20"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-parchment transition-transform duration-200 ${
                        marketing ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
                <p className="text-parchment/70 text-[12px] leading-[1.65]">
                  Remember campaign details for your inquiries. Advertising measurement runs only when both Analytics and Marketing are on.
                </p>
              </div>
            </div>

            <p className="mb-4 text-parchment/70 text-[12px] leading-[1.6]">Turning a category off refreshes this page. You can reopen these preferences from the footer.</p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={savePreferences}
                className="text-[11px] tracking-[0.12em] uppercase text-dark-bg bg-volt-bright px-6 py-2.5 min-h-[44px] hover:bg-parchment transition-colors duration-200"
              >
                Save Preferences
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
