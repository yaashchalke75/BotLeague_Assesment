import { useEffect, useState } from "react";
import { HiBars3, HiXMark } from "react-icons/hi2";
import { GiRobotGolem } from "react-icons/gi";
import { navLinks } from "../../data/navigation";
import Button from "../ui/Button";
import ImageWithFallback from "../ui/ImageWithFallback";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState(navLinks[0].label);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const link = navLinks.find(
              (item) => item.href === `#${entry.target.id}`,
            );

            if (link) {
              setActiveLink(link.label);
            }
          }
        });
      },
      {
        threshold: 0.5,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const handleClick = (link) => {
    setActiveLink(link.label);
    setIsOpen(false);

    const section = document.querySelector(link.href);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#top" className="flex shrink-0 items-center">
          <ImageWithFallback
            src="/images/logo.png"
            alt="BotLeague"
            className="h-9 w-auto object-contain sm:h-10"
            wrapperClassName="flex items-center gap-2"
            fallback={
              <>
                <span className="flex h-8 w-8 items-center justify-center bg-brand text-white">
                  <GiRobotGolem className="h-5 w-5" />
                </span>

                <span className="font-display text-lg font-bold uppercase tracking-wider text-white">
                  Bot<span className="text-brand">League</span>
                </span>
              </>
            }
          />
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <button
                onClick={() => handleClick(link)}
                className={`relative pb-1 text-sm font-medium transition-colors ${
                  activeLink === link.label
                    ? "text-white after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-brand"
                    : "text-ash hover:text-white"
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="solid-light" size="sm">
            Login
          </Button>

          <Button variant="primary" size="sm">
            Register Now
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="text-white lg:hidden"
        >
          {isOpen ? (
            <HiXMark className="h-7 w-7" />
          ) : (
            <HiBars3 className="h-7 w-7" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t border-line px-4 pb-6 pt-4 lg:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => handleClick(link)}
                  className={`block text-left text-sm font-medium transition-colors ${
                    activeLink === link.label
                      ? "text-white"
                      : "text-ash hover:text-white"
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-3">
            <Button variant="solid-light" fullWidth>
              Login
            </Button>

            <Button variant="primary" fullWidth>
              Register Now
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
