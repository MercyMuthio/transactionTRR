import { Shield } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-10 px-6 py-12 border-t border-white/10">
      <div className="max-w-6xl mx-auto text-center">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold text-white">Niobi ReconcilePro</span>
        </div>
        <p className="text-slate-400">&copy; 2025 Niobi ReconcilePro. Built for accurate financial reconciliation.</p>
      </div>
    </footer>
  );
}
