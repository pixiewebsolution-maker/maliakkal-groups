"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, ClipboardList, FileText, Gavel, HeartHandshake, LayoutDashboard, MessageSquareWarning, ShieldCheck, UserCog, Users } from "lucide-react";

const icons = { Briefcase, ClipboardList, FileText, Gavel, HeartHandshake, LayoutDashboard, MessageSquareWarning, ShieldCheck, UserCog, Users };

export type NavItem = { href: string; label: string; icon: keyof typeof icons; exact?: boolean };

/** Side navigation for the vendor portal and the admin area. A scrolling row on phones. */
export function SideNav({ items, label }: { items: NavItem[]; label: string }) {
  return <SideNavLinks items={items} label={label} pathname={usePathname()} />;
}

/** The same links without reading the URL, shown while the page streams in. */
export function SideNavLinks({ items, label, pathname }: { items: NavItem[]; label: string; pathname: string }) {
  return (
    <nav aria-label={label} className="-mx-5 overflow-x-auto px-5 lg:mx-0 lg:overflow-visible lg:px-0">
      <ul className="flex gap-1.5 lg:flex-col">
        {items.map(({ href, label, icon, exact }) => {
          const Icon = icons[icon];
          const active = exact ? pathname === href : pathname === href || pathname.startsWith(href + "/");
          return (
            <li key={href} className="shrink-0">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-2.5 rounded-full px-4 py-2.5 font-medium whitespace-nowrap transition-colors lg:rounded-xl ${
                  active ? "bg-forest text-paper" : "text-forest hover:bg-forest/8"
                }`}
              >
                <Icon className="h-4.5 w-4.5 shrink-0" aria-hidden />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
