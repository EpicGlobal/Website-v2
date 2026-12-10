import Link from 'next/link';
import { siteConfig } from '@/site/site-config';
import Image from 'next/image';
import logo from '@/assets/89c6c6b033fa0f92c4e3c1a320826a96a86b5469.png';
import epicLogo from '@/assets/008bdb4c58b9b740867427493f73689a3f551b75.png';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black leaf:bg-sky-800 water:bg-lime-800 orange:bg-orange-900 border-t border-white/10 leaf:border-sky-600/20 water:border-lime-600/20 orange:border-orange-700/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          <div className="md:col-span-5">
            <div className="flex items-center space-x-2.5 mb-4">
              <Link href="/" className="flex items-center space-x-2.5 group">
                <Image
                  src={logo}
                  alt="Epic Global Inc."
                  sizes="44px"
                  className="w-11 h-11 transition-transform group-hover:scale-105"
                />
                <Image
                  src={epicLogo}
                  alt=""
                  sizes="96px"
                  className="h-24 w-auto transition-transform group-hover:scale-105"
                />
              </Link>
            </div>
            <p className="text-gray-200 leaf:text-gray-100 text-sm max-w-md leading-relaxed mb-4">
              Epic Global Inc. is an Amazon wholesale trade partner, meaning an authorized Amazon reseller that buys your inventory at a negotiated wholesale price. Under our standard model, we then take on
              the advertising, marketplace fees, fulfillment and day-to-day selling across Amazon, Walmart and international
              markets, at our expense. You keep the brand.
            </p>
            <p className="text-cyan-300 leaf:text-sky-200 text-sm font-medium">
              We Buy It. You Profit.&trade;
            </p>
            <address className="not-italic mt-3 text-sm text-gray-300 leaf:text-sky-100">
              {siteConfig.streetAddress}, {siteConfig.locality}, {siteConfig.region} {siteConfig.postalCode}
            </address>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-white text-sm font-semibold mb-4">Navigation</h2>
            <ul className="space-y-2.5">
              <li>
                <Link href="/" className="text-sm text-gray-200 hover:text-[var(--pop)] leaf:text-gray-100 leaf:hover:text-sky-200 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-gray-200 hover:text-[var(--pop)] leaf:text-gray-100 leaf:hover:text-sky-200 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/our-model" className="text-sm text-gray-200 hover:text-[var(--pop)] leaf:text-gray-100 leaf:hover:text-sky-200 transition-colors">
                  Our Model
                </Link>
              </li>
              <li>
                <Link href="/intelligence" className="text-sm text-gray-200 hover:text-[var(--pop)] leaf:text-gray-100 leaf:hover:text-sky-200 transition-colors">
                  AI Intelligence
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="text-sm text-gray-200 hover:text-[var(--pop)] leaf:text-gray-100 leaf:hover:text-sky-200 transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/knowledge-base" className="text-sm text-gray-200 hover:text-[var(--pop)] leaf:text-gray-100 leaf:hover:text-sky-200 transition-colors">
                  Knowledge Base
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-white text-sm font-semibold mb-4">Resources</h2>
            <ul className="space-y-2.5">
              <li>
                <Link href="/faq" className="text-sm text-gray-200 hover:text-[var(--pop)] leaf:text-gray-100 leaf:hover:text-sky-200 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-gray-200 hover:text-[var(--pop)] leaf:text-gray-100 leaf:hover:text-sky-200 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sm text-gray-200 hover:text-[var(--pop)] leaf:text-gray-100 leaf:hover:text-sky-200 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/privacy-choices" className="text-sm text-gray-200 hover:text-[var(--pop)] leaf:text-gray-100 leaf:hover:text-sky-200 transition-colors">
                  Your Privacy Choices
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-gray-200 hover:text-[var(--pop)] leaf:text-gray-100 leaf:hover:text-sky-200 transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 leaf:border-sky-600/20">
          <p className="text-sm text-gray-300 leaf:text-gray-100 text-center">
            Copyright {currentYear} Epic Global Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
