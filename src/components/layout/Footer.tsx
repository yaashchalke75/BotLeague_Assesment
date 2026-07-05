import {
  footerLinksColumnOne,
  footerLinksColumnTwo,
} from "../../data/navigation";
import { socialLinks } from "../../data/ecosystem";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-black py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
        {/* Quick Links */}
        <div className="flex flex-col gap-3">
          <h3 className="text-lg font-display font-bold uppercase tracking-wider text-white">
            Quick Links
          </h3>

          <div className="grid grid-cols-2 gap-x-15 gap-y-2">
            <ul className="flex flex-col gap-2">
              {footerLinksColumnOne.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-ash transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <ul className="flex flex-col gap-2">
              {footerLinksColumnTwo.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-ash transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social */}
        <div className="flex flex-col items-start lg:items-end gap-3">
          <h3 className="text-lg font-display font-bold uppercase tracking-wider text-white">
            Social Media
          </h3>

          <div className="flex gap-5">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.id}
                  href={social.href}
                  aria-label={social.label}
                  className="text-ash transition-colors hover:text-brand"
                >
                  <Icon className="h-8 w-8" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
