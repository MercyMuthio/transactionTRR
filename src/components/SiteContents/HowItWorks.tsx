import { FileText, Zap, BarChart3 } from "lucide-react";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative z-10 px-6 py-20 bg-white/5 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white text-center mb-16">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Step icon={<FileText className="w-8 h-8 text-white" />} title="1. Upload Files" desc="Upload your internal system export and payment processor statement in CSV format." />
          <Step icon={<Zap className="w-8 h-8 text-white" />} title="2. Auto-Match" desc="Our system automatically compares transactions using transaction references." />
          <Step icon={<BarChart3 className="w-8 h-8 text-white" />} title="3. Review Results" desc="Get a detailed summary with matched, missing, and extra transactions highlighted." />
        </div>
      </div>
    </section>
  );
}

function Step({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="text-center">
      <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-white mb-4">{title}</h3>
      <p className="text-slate-300">{desc}</p>
    </div>
  );
}
