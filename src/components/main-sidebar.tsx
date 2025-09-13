"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Book,
  Code,
  GraduationCap,
  LayoutDashboard,
  Sparkles,
} from "lucide-react";

import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";

export function MainSidebar() {
  const pathname = usePathname();
  const { state } = useSidebar();

  const menuItems = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/analyzer", label: "Code Analyzer", icon: Code },
    { href: "/exercises", label: "Exercises", icon: Sparkles },
    { href: "/tutorials", label: "Tutorials", icon: Book },
  ];

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <GraduationCap className="w-8 h-8 text-primary" />
          <h1
            className={`text-xl font-bold font-headline transition-opacity duration-200 ${
              state === "collapsed" ? "opacity-0" : "opacity-100"
            }`}
          >
            CodeSage
          </h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref legacyBehavior>
                <SidebarMenuButton
                  asChild
                  isActive={
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href)
                  }
                  tooltip={item.label}
                >
                  <a>
                    <item.icon />
                    <span>{item.label}</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>{/* User profile can be added here */}</SidebarFooter>
    </>
  );
}
