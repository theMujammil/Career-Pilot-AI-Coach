import React from "react";
import { AppSidebar } from "@/components/sidebar";
import { SignedIn } from "@clerk/nextjs";
import { UserMenu } from "@/components/user-menu";
import { checkUser } from "@/lib/checkUser";

const MainLayout = async ({ children }) => {
  await checkUser();
  
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Left Sidebar */}
      <AppSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col ml-64 overflow-hidden shadow-2xl relative z-10">
        {/* Top Navbar */}
        <header className="h-16 flex items-center justify-between px-8 border-b bg-white dark:bg-card z-50">
          <div className="flex items-center space-x-6">
            {/* Nav Tabs */}
            <div className="hidden md:flex space-x-1 border rounded-full p-1 bg-gray-50 dark:bg-muted font-bold text-[10px] text-gray-500 dark:text-muted-foreground w-max shadow-sm tracking-widest uppercase">
              <button className="px-5 py-1.5 rounded-full bg-blue-600 text-white shadow-sm transition-all">Resumes</button>
              <button className="px-5 py-1.5 rounded-full hover:bg-white dark:hover:bg-background hover:text-foreground transition-all">Cover Letters</button>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
             <SignedIn>
                <UserMenu />
             </SignedIn>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-10 bg-gray-50 dark:bg-background">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
