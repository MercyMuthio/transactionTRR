import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Badge } from "../ui/badge";

export function HeroSection() {
  return (
    <section className="text-center">
      <div className="mb-8">
        <Badge className="mb-4 bg-secondary font-medium text-primary hover:bg-secondary/90">
          <Zap className="w-4 h-4 mr-2" />
          Automated Transaction Reconciliation
       </Badge>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Reconcile Your
          <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"> Transactions</span>
          <br />Effortlessly
        </h1>
        <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          Compare your internal system transactions with payment processor statements. 
          Identify discrepancies instantly and maintain financial accuracy with our powerful reconciliation tool.
        </p>
      </div>
      <div className="mb-16">
        <Link href="/dashboard">
          <Button variant="outline">
            Go to Reconciliation Page
            <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
