import { AlertTriangle, Settings, Plug, CreditCard, Shield, ArrowRight } from "lucide-react";

const painPoints = [
  { icon: Settings, text: "ছোট আপডেটে আটকে যাওয়া", subtext: "প্রোডাক্ট চেঞ্জ, ব্যানার আপডেট" },
  { icon: AlertTriangle, text: "টেকনিক্যাল সমস্যা", subtext: "সাইট ডাউন, স্লো লোডিং" },
  { icon: Plug, text: "প্লাগইন ইস্যু", subtext: "আপডেট কনফ্লিক্ট, ক্র্যাশ" },
  { icon: CreditCard, text: "পেমেন্ট/চেকআউট গ্লিচ", subtext: "কাস্টমার হারানো" },
];

const ProblemSection = () => {
  return (
    <section className="section-spacing relative">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-destructive/20 text-destructive border border-destructive/30 mb-4">
              <AlertTriangle className="w-3 h-3" />
              সমস্যা
            </span>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-foreground">
              ওয়েবসাইট বানানো নয়—
              <span className="gradient-text block mt-1">ওয়েবসাইট চালানোই আসল সমস্যা</span>
            </h2>
            <p className="text-foreground/80 text-base md:text-lg leading-relaxed mb-6">
              অনেকেই ওয়েবসাইট বানানোর পর আটকে যায়—ছোট আপডেট, টেকনিক্যাল সমস্যা, প্লাগইন ইস্যু, পেমেন্ট/চেকআউট গ্লিচ।
            </p>
            
            {/* Solution highlight */}
            <div className="glass-card p-5 border-accent/30">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-foreground font-semibold mb-1 flex items-center gap-2">
                    সমাধান
                    <ArrowRight className="w-4 h-4 text-accent" />
                  </p>
                  <p className="text-accent font-semibold text-lg">
                    Bangladesh Launch উপলক্ষে ১২ মাস ফ্রি ওয়েবসাইট ম্যানেজমেন্ট
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Pain cards */}
          <div className="grid grid-cols-2 gap-4">
            {painPoints.map((point, index) => (
              <div
                key={index}
                className="glass-card p-5 flex flex-col items-center text-center hover:border-destructive/50 transition-colors duration-300 group"
              >
                <div className="w-14 h-14 rounded-xl bg-destructive/20 flex items-center justify-center mb-3 group-hover:bg-destructive/30 transition-colors">
                  <point.icon className="w-7 h-7 text-destructive" />
                </div>
                <span className="text-base font-semibold text-foreground mb-1">{point.text}</span>
                <span className="text-xs text-foreground/60">{point.subtext}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
