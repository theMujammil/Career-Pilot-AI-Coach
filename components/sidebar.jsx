"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  GraduationCap,
  PenBox,
  BarChart,
  Cpu,
  User,
  Mic,
} from "lucide-react";
import Image from "next/image";
import { Button } from "./ui/button";

const mainLinks = [
  { href: "/dashboard", label: "MY DASHBOARD", icon: LayoutDashboard },
  { href: "/resume", label: "BUILD RESUME", icon: FileText },
  { href: "/ai-cover-letter", label: "COVER LETTERS", icon: PenBox },
  { href: "/interview", label: "INTERVIEW PREP", icon: GraduationCap },
  { href: "/dashboard/insights", label: "INDUSTRY INSIGHTS", icon: BarChart },
  { href: "/account", label: "MY ACCOUNT", icon: User },
];

const futureLinks = [
  { label: "AI RESUME AGENT", icon: Cpu },
  { label: "AI INTERVIEW", icon: Mic },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 fixed left-0 top-0 h-screen flex flex-col bg-[#010101] text-white border-r border-white/5">
      <div className="p-6">
        <Link href="/">
          <Image
            src="/CareerPilotAI_logo.svg"
            alt="CareerPilot Ai"
            width={150}
            height={40}
            className="w-auto h-10"
          />
        </Link>

      </div>

      <div className="flex-1 overflow-y-auto px-4 py-2 space-y-1 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent text-xs font-bold tracking-wider">
        <p className="px-3 mb-3 text-white/20 text-[10px] uppercase tracking-[0.2em] font-black">Main Menu</p>
        {mainLinks.map((link) => {
          const isActive = pathname === link.href || (link.href !== "/dashboard" && pathname.startsWith(link.href));
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-300 ${
                isActive
                  ? "bg-white/5 text-white ring-1 ring-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                  : "text-white/40 hover:bg-white/5 hover:text-white"
              }`}
            >
              <link.icon className={`h-4 w-4 transition-colors ${isActive ? "text-blue-500" : "text-white/20"}`} />
              <span>{link.label}</span>
            </Link>
          );
        })}

        <div className="pt-8">
           <p className="px-3 mb-3 text-white/30 text-[10px] uppercase tracking-[0.2em] font-black">Coming Soon</p>
           {futureLinks.map((link, idx) => (
             <div
               key={idx}
               className="flex items-center gap-3 px-3 py-3 rounded-xl text-white/25 cursor-not-allowed"
             >
               <link.icon className="h-4 w-4 text-white/15" />
               <span className="flex items-center gap-2">
                  {link.label}
                  <span className="text-[8px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded-full border border-blue-500/20 font-black">SOON</span>
               </span>
             </div>
           ))}
        </div>
      </div>

      <div className="p-6 mt-auto border-t border-white/5 bg-black/40">
        <p className="text-[10px] text-white/10 text-center uppercase tracking-[0.3em] font-black">CareerPilot Ai v1.0</p>
      </div>
    </div>
  );
}
