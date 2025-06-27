import React from "react";
import Image from "next/image";

export function Header() {
  return (
    <header className="relative z-10 px-6 py-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-40 h-40 bg-gradient-to-r from-green-500 to-dark-green-500 rounded-lg flex items-center justify-center">
            <Image src="/Images/logo.jpeg" alt="Niobi " width={100} height={100} />
          </div>
          <span className="text-2xl font-bold text-white">Niobi ReconcilePro</span>
        </div>
        
      </div>
    </header>
  );
}
