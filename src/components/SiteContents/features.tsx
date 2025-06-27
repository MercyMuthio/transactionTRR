import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";

export function Features() {
  return (
    <section id="features" className="grid md:grid-cols-3 gap-8 mb-20">
      <FeatureCard
        icon={<CheckCircle className="w-6 h-6 text-green-400" />}
        bgColor="bg-green-500/20"
        title="Matched Transactions"
        description="Instantly identify transactions that match perfectly between your system and payment processor."
      />
      <FeatureCard
        icon={<AlertTriangle className="w-6 h-6 text-yellow-400" />}
        bgColor="bg-yellow-500/20"
        title="Internal Only"
        description="Spot transactions that exist in your system but are missing from the processor statement."
      />
      <FeatureCard
        icon={<XCircle className="w-6 h-6 text-red-400" />}
        bgColor="bg-red-500/20"
        title="Provider Only"
        description="Discover transactions in the processor statement that do not exist in your internal system."
      />
    </section>
  );
}

function FeatureCard({ icon, bgColor, title, description }: { icon: React.ReactNode, bgColor: string, title: string, description: string }) {
  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 group">
      <div className={`w-12 h-12 ${bgColor} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
      <p className="text-slate-300">{description}</p>
    </div>
  );
}
