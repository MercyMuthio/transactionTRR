"use client"

import { AnimatedBackground } from "@/components/SiteContents/Background";
import { Features } from "@/components/SiteContents/features";
import { Footer } from "@/components/SiteContents/Footer";
import { Header } from "@/components/SiteContents/Header";
import { HeroSection } from "@/components/SiteContents/Hero";
import { HowItWorks } from "@/components/SiteContents/HowItWorks";
import React from "react";



export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-slate-900 relative">
      <AnimatedBackground />
      <Header />
      <main className="relative z-10 px-6 py-20">
        <HeroSection />
        <Features />
       
      </main>
      <HowItWorks />
      <Footer />
    </div>
  );
}
