import { ShoppingCart, FileCheck, HeadphonesIcon, Gift, Star, Target } from "lucide-react";

const trustPoints = [
  {
    icon: ShoppingCart,
    title: "eCommerce-first mindset",
    description: "Conversion + structure focused approach",
  },
  {
    icon: FileCheck,
    title: "Clear plan + deliverables",
    description: "কোন hidden cost নেই—সব transparent",
  },
  {
    icon: HeadphonesIcon,
    title: "Support included",
    description: "সবচেয়ে বড় সমস্যার সমাধান",
  },
  {
    icon: Gift,
    title: "Launch special offer",
    description: "Reviews সংগ্রহ করতে support-heavy deal",
  },
];

const TrustSection = () => {
  return (
    <section className="section-spacing relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/20 text-primary border border-primary/30 mb-4">
              <Target className="w-3 h-3" />
              কেন আমরা
            </span>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-foreground">
              কেন <span className="gradient-text">Funneldot™</span>?
            </h2>
            <p className="text-foreground/80 text-base md:text-lg leading-relaxed mb-6">
              আমরা শুধু ওয়েবসাইট বানাই না—আমরা <span className="text-primary font-semibold">eCommerce conversion</span> এবং <span className="text-primary font-semibold">structure</span> বুঝি।
            </p>
            
            {/* Why this offer box */}
            <div className="glass-card p-5 border-accent/30 mb-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Star className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-foreground font-semibold mb-1">কেন এই অফার?</p>
                  <p className="text-foreground/80 text-sm">
                    Bangladesh launch উপলক্ষে আমরা <span className="text-accent font-semibold">reviews সংগ্রহ</span> করতে চাই—তাই অফারটা "support-heavy"। আপনি সুবিধা পাবেন, আমরা feedback পাবো।
                  </p>
                </div>
              </div>
            </div>
            
            {/* Funneldot logo/brand area */}
            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-secondary border border-border">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <span className="text-primary font-bold text-xl">F</span>
              </div>
              <div>
                <span className="font-bold text-lg text-foreground">Funneldot™</span>
                <p className="text-xs text-foreground/60">eCommerce Solutions</p>
              </div>
            </div>
          </div>

          {/* Right: Proof tiles */}
          <div className="grid grid-cols-2 gap-4">
            {trustPoints.map((point, index) => (
              <div
                key={index}
                className="glass-card p-5 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                  <point.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-bold mb-1 text-foreground">{point.title}</h4>
                <p className="text-sm text-foreground/60">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
