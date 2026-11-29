"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type NavItem =
  | {
      title: string;
      items: Array<{ title: string; href: string }>;
      href?: undefined;
      className?: string;
      rel?: string;
      subtitle?: string;
      subtitleClass?: string;
    }
  | {
      title: string;
      href: string;
      items?: undefined;
      className?: string;
      rel?: string;
      subtitle?: string;
      subtitleClass?: string;
    };

export const navItems: NavItem[] = [
  {
    title: "Book Stalls",
    items: [
      {
        title: "Hanger 1 : Industrial & Corporate Stalls",
        href: "/hanger-1",
      },
      {
        title: "Hanger 2 : Industrial and Corporate Stalls",
        href: "/hanger-2",
      },
      {
        title: "Hanger 3 : Agro & SMEs stalls",
        href: "/bds-pavilion",
      },
      {
        title: "Hanger 4 : Automobiles Stalls",
        href: "/auto-bds-pavilion",
      },
      {
        title: "Hanger 5 : Food Stalls",
        href: "/food-stalls",
      },
      {
        title: "Sponsorship",
        href: "/sponsorship",
      },
    ],
  },
  {
    title: "Sponsorships",
    href: "/sponsorship",
  },
  {
    title: "Learn & Work",
    href: "/learn-and-work",
    subtitle: "Platform",
    subtitleClass: "text-green-700",
  },
  {
    title: "BDS Connect",
    href: "/bds-connect",
    subtitle: "Platform",
    subtitleClass: "text-green-700",
  },
  {
    title: "BUSINESS SUMMIT",
    href: "/thematic",
    subtitle: "Register Now",
    subtitleClass: "text-green-700",
  },
  {
    title: "Startup & Entrepreneurship",
    href: "/startup-and-entrepreneurship",
    subtitle: "Join Now",
    subtitleClass: "text-green-700",
  },
  {
    title: "FAQ",
    items: [
      { title: "All FAQs & Official Guide", href: "/faq" },
      { title: "Welcome, Targets & Key Dates", href: "/faq#section-welcome-guide" },
      { title: "General Info, Theme & Mascot", href: "/faq#section-general" },
      { title: "Learn & Work Platform FAQ", href: "/faq#section-learn-and-work" },
      { title: "Startup & Entrepreneurship FAQ", href: "/faq#section-startup-pavilion" },
      { title: "BIRATBAZAAR BDS Connect FAQ", href: "/faq#section-bds-connect" },
      { title: "Birat Business Summit 2026 FAQ", href: "/faq#section-business-summit" },
      { title: "Exhibition, Agro & MADA Auto FAQ", href: "/faq#section-exhibition" },
      { title: "Goals, Impact & Measurement", href: "/faq#section-impact" },
      { title: "Venue Map & Visit Planner", href: "/faq#section-visit-plan" },
      { title: "Sponsors & Partners FAQ", href: "/faq#section-sponsors" },
      { title: "Contacts & Digital Channels", href: "/faq#section-contact" },
      { title: "Glossary & Leadership", href: "/faq#section-glossary" },
      { title: "Download Official FAQ PDF", href: "/FAQ%20final.pdf" },
    ],
  },
  {
    title: "Others",
    items: [
      { title: "Birat Expo'25", href: "/biratexpo-2025" },
      { title: "Birat Expo'22", href: "/biratexpo-2022" },
      {
        title: "Organizer",
        href: "/organizer",
      },
      {
        title: "Floor Plan",
        href: "/floorplan",
      },
      {
        title: "Proposal",
        href: "/proposal",
      },
    ],
  },
  // about
];
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="bg-white sticky shadow-2xl top-0 z-50">
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center h-20">
        <Link href="/">
          <Image
            src="/logo2.png"
            alt="Birat Expo 2025"
            width={230}
            height={60}
            className="-ml-[20px]"
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center justify-end space-x-2 lg:space-x-4">
          {navItems.map((item, index) => (
            <div key={index} className="relative group">
              {item.items ? (
                <>
                  <button className="cursor-pointer bg-white text-sm text-gray-900 font-semibold flex items-center whitespace-nowrap hover:text-blue-600 transition-colors duration-200">
                    {item.title}
                    <svg
                      className="ml-1 h-5 w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                  <div className="absolute right-0 mt-2 w-64 max-h-[75vh] overflow-y-auto rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 divide-y divide-gray-100 focus:outline-none invisible group-hover:visible transition-all duration-300 opacity-0 group-hover:opacity-100">
                    {item.items.map((subItem, subIndex) => (
                      <Link
                        key={subIndex}
                        href={subItem.href}
                        className="cursor-pointer block px-4 py-2 text-sm text-gray-900 font-medium hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
                      >
                        {subItem.title}
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <Link
                  href={item.href}
                  className={`cursor-pointer px-2 lg:px-3 py-2 bg-white text-sm text-gray-900 flex flex-col justify-center items-center whitespace-nowrap hover:text-blue-600 transition-colors duration-200 ${
                    item.className || ""
                  }`}
                  rel={item.rel}
                >
                  {item.title}
                  {item.subtitle && (
                    <span
                      className={`text-[0.6rem] ${item.subtitleClass} leading-[0.3rem]`}
                    >
                      {item.subtitle}
                    </span>
                  )}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button className="cursor-pointer md:hidden focus:outline-none" onClick={toggleMenu}>
          <svg
            className="w-6 h-6 text-gray-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity duration-300 ${
          isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className={`bg-white h-full w-64 p-4 overflow-y-auto transform transition-transform duration-300 ease-in-out ${
            isMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <button className="cursor-pointer mb-4 focus:outline-none" onClick={toggleMenu}>
            <svg
              className="w-6 h-6 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
          {navItems.map((item, index) => (
            <div key={index} className="mb-4">
              <h3 className="font-semibold mb-2 text-gray-900">{item.title}</h3>
              {item.items ? (
                <ul className="pl-4">
                  {item.items.map((subItem, subIndex) => (
                    <li key={subIndex} className="mb-1">
                      <Link
                        href={subItem.href}
                        className="cursor-pointer text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200"
                      >
                        {subItem.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <Link
                  href={item.href}
                  className={`cursor-pointer text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200 ${
                    item.className || ""
                  }`}
                  rel={item.rel}
                >
                  {item.title}
                  {item.subtitle && (
                    <span
                      className={`text-[0.6rem] ${item.subtitleClass} leading-[0.3rem] ml-2`}
                    >
                      ({item.subtitle})
                    </span>
                  )}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
