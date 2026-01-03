import { ShoppingCart, Upload, CreditCard, Search, Smartphone, BarChart3, Package } from "lucide-react";

const deliverables = [
  {
    icon: ShoppingCart,
    title: "WordPress eCommerce",
    description: "ফুল ফাংশনাল স্টোর সেটআপ",
    highlight: true,
  },
  {
    icon: Upload,
    title: "Product Upload",
    description: "প্রোডাক্ট + ইনফো সেটআপ (প্ল্যান অনুযায়ী)",
    highlight: false,
  },
  {
    icon: CreditCard,
    title: "Payment Integration",
    description: "পেমেন্ট গেটওয়ে (যদি থাকে)",
    highlight: false,
  },
  {
    icon: Search,
    title: "Basic SEO",
    description: "সার্চ ইঞ্জিন অপ্টিমাইজেশন",
    highlight: false,
  },
  {
    icon: Smartphone,
    title: "Mobile Responsive",
    description: "সব ডিভাইসে সুন্দর + ফাস্ট",
    highlight: false,
  },
  {
    icon: BarChart3,
    title: "Tracking Ready",
    description: "Pixel + Analytics সেটআপ",
    highlight: false,
  },
];

const DeliverablesSection = () => {
  return (
    <section className="section-spacing relative">
      {/* Background accent */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      
      <div className="section-container relative z-10">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/20 text-primary border border-primary/30 mb-4">
            <Package className="w-3 h-3" />
            ডেলিভারেবলস
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
            আপনি যা যা পাচ্ছেন
          </h2>
          <p className="text-foreground/70 max-w-xl mx-auto">
            সব প্ল্যানে বেসিকভাবে থাকবে
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {deliverables.map((item, index) => (
            <div
              key={index}
              className={`glass-card p-6 group hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 ${
                item.highlight ? 'border-primary/30 glow-primary' : ''
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${
                item.highlight ? 'bg-primary/20' : 'bg-primary/10'
              }`}>
                <item.icon className={`w-7 h-7 ${item.highlight ? 'text-primary' : 'text-primary'}`} />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-foreground/70 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DeliverablesSection;
