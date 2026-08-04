"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, ListMusic, PlusCircle, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { ThemeSelector } from "@/components/ThemeSelector";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/add", label: "Add Concert", icon: PlusCircle },
  { href: "/concerts", label: "My Concerts", icon: ListMusic },
];

type AppShellProps = {
  userEmail: string;
  children: React.ReactNode;
};

export function AppShell({ userEmail, children }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-base-200/40">
      <header className="navbar bg-base-100 border-b border-base-300 px-4 lg:px-8">
        <div className="flex-1">
          <div>
            <p className="text-xl font-bold">Concert Cost Tracker</p>
            <p className="text-sm text-base-content/70 hidden sm:block">
              Track what you spend, how long you stayed, and how much fun you had.
            </p>
          </div>
        </div>
        <div className="flex-none gap-2 items-center">
          <ThemeSelector className="hidden md:block" />
          <div className="badge badge-outline max-w-[180px] truncate">{userEmail}</div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Log out</span>
          </button>
        </div>
      </header>

      <div className="border-b border-base-300 bg-base-100 px-4 lg:px-8 py-3 md:hidden">
        <ThemeSelector />
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 lg:flex-row lg:px-8">
        <aside className="lg:w-56 shrink-0">
          <ul className="menu menu-horizontal lg:menu-vertical bg-base-100 rounded-box border border-base-300 p-2 shadow-sm w-full">
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={pathname === href ? "active font-semibold" : ""}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
