"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./icons";


const sidebarItems = [
  {
    label: "Home",
    icon: "home",
    href: "/",
  },
  {
    label: "Shorts",
    icon: "shorts",
    href: "/Shorts",
  },
  {
    label: "Subscriptions",
    icon: "subscriptions",
    href: "/Subs",
  },
  {
    label: "You",
    icon: "you",
    href: "/You",
  },
];

export default function HomeSidebar() {
  const pathname = usePathname();

  return (
    <aside className="yt-sidebar">
      <nav>
        {sidebarItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={`home-sidebar-link ${
              pathname === item.href ? "active" : ""
            }`}
          >

              <Icon
                type={item.icon}
                active={pathname === item.href}
              />
          

            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}