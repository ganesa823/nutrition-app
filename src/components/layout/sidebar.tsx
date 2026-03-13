"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Inbox,
  ListTodo,
  CalendarDays,
  FolderKanban,
  Snowflake,
  Plus,
  Brain,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "キャプチャ", icon: Plus },
  { href: "/inbox", label: "Inbox", icon: Inbox },
  { href: "/tasks", label: "タスク", icon: ListTodo },
  { href: "/tasks/cold", label: "Cold Tasks", icon: Snowflake },
  { href: "/planner", label: "My Day", icon: CalendarDays },
  { href: "/para", label: "PARA", icon: FolderKanban },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col w-64 border-r border-gray-200 bg-white">
      <div className="flex items-center gap-2 px-6 py-5 border-b border-gray-200">
        <Brain className="w-6 h-6 text-brand-600" />
        <h1 className="text-lg font-bold text-gray-900">Second Brain</h1>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-brand-50 text-brand-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="px-4 py-4 border-t border-gray-200">
        <p className="text-xs text-gray-400 text-center">
          GTD + PARA Method
        </p>
      </div>
    </aside>
  );
}
