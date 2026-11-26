"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AiFillBug } from "react-icons/ai";
import classNames from "classnames";

const links = [
  { label: "Dashboard", href: "/" },
  { label: "Issues", href: "/issues" },
];

const NavLinks = () => {
  const pathname = usePathname();

  return (
    <ul className="flex space-x-6">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className={classNames({
              "text-zinc-900": pathname === link.href,
              "text-zinc-500": pathname !== link.href,
              "hover:text-zinc-800 transition-colors": true,
            })}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
};

// Optional fallback so links don't pop in abruptly during streaming
const NavLinksFallback = () => (
  <ul className="flex space-x-6">
    {links.map((link) => (
      <li key={link.href}>
        <Link href={link.href} className="text-zinc-500">
          {link.label}
        </Link>
      </li>
    ))}
  </ul>
);

const NavBar = () => {
  return (
    <nav className="flex space-x-6 border-b mb-5 px-5 h-14 items-center">
      <Link href="/">
        <AiFillBug />
      </Link>
      <Suspense fallback={<NavLinksFallback />}>
        <NavLinks />
      </Suspense>
    </nav>
  );
};

export default NavBar;
