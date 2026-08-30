"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useUser, useClerk } from "@clerk/nextjs";
import { 
  User, 
  Settings, 
  HelpCircle, 
  Moon, 
  Sun, 
  LogOut, 
  ChevronDown,
  Sparkles
} from "lucide-react";
import Image from "next/image";
import { useTheme } from "next-themes";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function UserMenu() {
  const { user } = useUser();
  const { signOut } = useClerk();
  const { theme, setTheme } = useTheme();
  const router = useRouter();

  if (!user) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="flex items-center gap-3 cursor-pointer p-1.5 pr-4 rounded-full bg-white dark:bg-muted border shadow-sm hover:bg-gray-100 dark:hover:bg-muted/80 transition-all group">
          <div className="relative h-10 w-10 flex-shrink-0">
             <Image
                src={user.imageUrl}
                alt={user.fullName || "User"}
                width={40}
                height={40}
                className="rounded-full object-cover ring-2 ring-white dark:ring-background shadow-md group-hover:scale-105 transition-transform"
             />
          </div>
          <div className="flex flex-col text-left mr-1">
             <span className="text-[11px] font-black leading-tight text-gray-900 dark:text-white tracking-widest uppercase mb-0.5">My Account</span>
             <span className="text-[10px] text-gray-500 font-bold uppercase tracking-tight opacity-70 group-hover:opacity-100 transition-opacity">Personal</span>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors" />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-72 mt-2 p-0 rounded-2xl shadow-2xl border-none overflow-hidden" align="end">
        {/* User Info Header */}
        <div className="p-5 bg-gradient-to-br from-gray-50 to-white dark:from-muted/50 dark:to-background border-b dark:border-white/5">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-black text-gray-800 dark:text-white truncate tracking-tight">{user.primaryEmailAddress?.emailAddress}</p>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase text-blue-600 dark:text-blue-400">Free Plan</span>
              <button 
                onClick={() => router.push("/upgrade")}
                className="text-[10px] font-black uppercase text-blue-600 hover:text-blue-800 underline decoration-2 underline-offset-2 transition-colors"
                >
                Upgrade
              </button>
            </div>
          </div>
        </div>

        <DropdownMenuGroup className="p-2 bg-white dark:bg-card">
          <DropdownMenuItem asChild className="p-3 cursor-pointer rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 group transition-all">
            <Link href="/account" className="flex items-center gap-3 w-full font-bold text-sm text-gray-600 dark:text-gray-300 group-hover:text-blue-600">
              <div className="bg-gray-100 dark:bg-muted p-2 rounded-lg group-hover:bg-blue-100 transition-colors">
                <User className="w-4 h-4" />
              </div>
              Account
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem asChild className="p-3 cursor-pointer rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 group transition-all">
            <Link href="/suggest-feature" className="flex items-center gap-3 w-full font-bold text-sm text-gray-600 dark:text-gray-300 group-hover:text-blue-600">
              <div className="bg-gray-100 dark:bg-muted p-2 rounded-lg group-hover:bg-blue-100 transition-colors">
                <Sparkles className="w-4 h-4" />
              </div>
              Suggest Feature
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem asChild className="p-3 cursor-pointer rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 group transition-all">
            <Link href="/user-guides" className="flex items-center gap-3 w-full font-bold text-sm text-gray-600 dark:text-gray-300 group-hover:text-blue-600">
              <div className="bg-gray-100 dark:bg-muted p-2 rounded-lg group-hover:bg-blue-100 transition-colors">
                <HelpCircle className="w-4 h-4" />
              </div>
              User Guides
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem 
            className="p-3 cursor-pointer rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 group transition-all"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
            <div className="flex items-center gap-3 w-full font-bold text-sm text-gray-600 dark:text-gray-300 group-hover:text-blue-600">
               <div className="bg-gray-100 dark:bg-muted p-2 rounded-lg group-hover:bg-blue-100 transition-colors">
                 {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
               </div>
               Theme
               <span className="ml-auto text-[10px] text-gray-400 capitalize">{theme}</span>
            </div>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="bg-gray-100 dark:bg-white/5 mx-2" />

        <div className="p-2 bg-white dark:bg-card">
           <DropdownMenuItem 
             className="p-3 cursor-pointer rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 group transition-all font-bold text-sm"
             onClick={() => signOut(() => router.push("/"))}
             >
             <div className="bg-red-50 dark:bg-red-900/20 p-2 rounded-lg group-hover:bg-red-100 transition-colors">
               <LogOut className="w-4 h-4" />
             </div>
             Sign-out
           </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
