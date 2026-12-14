import Link from 'next/link';
import { type MouseEvent, useEffect, useState } from 'react';
import { useAnalytics } from '@/hooks/useAnalytics';
import { HubSpotModal } from '@/app/components/HubSpotModal';
import { getDefaultCtaVariant, readOrCreateCtaVariant } from '@/site/cta-variant';
import { siteConfig } from '@/site/site-config';

export function StickyCtaMobile() {
  const [showModal, setShowModal] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [buttonText, setButtonText] = useState(getDefaultCtaVariant());
  const { trackClick, trackCtaButtonClick } = useAnalytics();

  // Dec 14 2026 (Brex): with booking off, the phone bar says "Contact us" and opens the /contact lead form (no calendar).
  const booking = siteConfig.bookACallEnabled;

  useEffect(() => {
    if (!siteConfig.bookACallEnabled) return;
    setButtonText(readOrCreateCtaVariant());
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const anyVisible = entries.some((entry) => entry.isIntersecting);
        const scrollPosition = window.scrollY;
        const hasScrolled = scrollPosition > 400;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrolledToBottom = scrollPosition + windowHeight >= documentHeight - 150;

        setIsVisible(hasScrolled && !anyVisible && !scrolledToBottom);
      },
      {
        threshold: 0.2,
        rootMargin: '100px 0px 250px 0px',
      }
    );

    const ctaButtons = document.querySelectorAll(
      '[data-primary-cta="true"], button[class*="bg-gradient-to-r"]'
    );
    const footer = document.querySelector('footer');

    ctaButtons.forEach((button) => {
      if (!button.closest('[class*="fixed bottom-0"]')) {
        observer.observe(button);
      }
    });

    if (footer) {
      observer.observe(footer);
    }

    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const hasScrolled = scrollPosition > 400;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrolledToBottom = scrollPosition + windowHeight >= documentHeight - 150;

      if (!hasScrolled || scrolledToBottom) {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleClick = () => {
    trackClick(buttonText, 'CTA Button A/B Test', {
      location: 'Mobile Sticky CTA',
      variant: buttonText,
      button_style: 'primary',
    });
    trackCtaButtonClick(buttonText, {
      location: 'Mobile Sticky CTA',
      variant: buttonText,
      button_style: 'primary',
    });
    setShowModal(true);
  };

  const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!booking) {
      trackClick('Contact us', 'CTA Button', { location: 'Mobile Sticky CTA', button_style: 'primary' });
      return;
    }
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    handleClick();
  };

  if (!isVisible) {
    return null;
  }

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 z-40 p-4 bg-gradient-to-t from-black via-black/95 to-transparent dark:from-black dark:via-black/95 dark:to-transparent orange:from-orange-900/50 orange:via-orange-900/40 orange:to-transparent water:from-emerald-900/50 water:via-emerald-900/40 water:to-transparent leaf:from-sky-900/50 leaf:via-sky-900/40 leaf:to-transparent soft-dark:from-lime-900/50 soft-dark:via-lime-900/40 soft-dark:to-transparent light:from-gray-200/50 light:via-gray-200/40 light:to-transparent md:hidden">
        <Link
          href={booking ? siteConfig.primaryCtaHref : '/contact'}
          data-primary-cta="true"
          aria-haspopup={booking ? 'dialog' : undefined}
          onClick={handleAnchorClick}
          className="relative block w-full overflow-hidden rounded-lg bg-[var(--pop)] py-4 text-center text-lg font-semibold text-[var(--on-pop)] shadow-lg shadow-black/30 transition-all duration-300 hover:bg-[var(--pop-hover)] active:scale-95"
        >
          {booking ? buttonText : 'Contact us'}
        </Link>
      </div>

      {booking ? <HubSpotModal isOpen={showModal} onClose={() => setShowModal(false)} /> : null}
    </>
  );
}
