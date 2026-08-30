import Header from "@/components/header";
import React from "react";

export default function MarketingLayout({ children }) {
  return (
    <>
      <Header />
      {children}
      <footer className="bg-muted/50 py-12">
        <div className="container mx-auto px-4 text-center text-gray-200">
          <p>Powered by CareerPilot Ai</p>
        </div>
      </footer>
    </>
  );
}
