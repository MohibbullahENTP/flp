import { Check, X, Shield, AlertCircle } from "lucide-react";

const included = [
  { text: "Technical issue handling", subtext: "সাইট ডাউন, এরর ফিক্স" },
  { text: "Small changes", subtext: "প্রোডাক্ট ইনফো, ব্যানার আপডেট" },
  { text: "Monthly updates", subtext: "প্ল্যান অনুযায়ী ১–৪ বার" },
  { text: "Support guidance", subtext: "কী করা উচিত / কী নয়" },
];

const notIncluded = [
  { text: "Full redesign / new feature", subtext: "আলাদা প্রজেক্ট হিসেবে" },
  { text: "Paid plugin/theme licenses", subtext: "যদি দরকার হয়" },
  { text: "Unlimited daily edits", subtext: "মাসিক লিমিট আছে" },
];

const ManagementHighlight = () => {
  return (
    <section className="section-spacing relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="section-container relative z-10">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-accent/20 text-accent border border-accent/30 mb-4">
            <Shield className="w-3 h-3" />
            ম্যানেজমেন্ট ডিটেইলস
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
            ১২ মাস ফ্রি ম্যানেজমেন্ট মানে কী?
          </h2>
          <p className="text-foreground/70 max-w-xl mx-auto">
            আপনার চিন্তা কমাতে এবং ব্যবসায় ফোকাস করতে সাহায্য করতে
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Included */}
          <div className="glass-card p-6 md:p-8 border-accent/40">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <Check className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-accent">Included ✓</h3>
                <p className="text-xs text-foreground/60">এগুলো ফ্রিতে পাবেন</p>
              </div>
            </div>
            <ul className="space-y-4">
              {included.map((item, index) => (
                <li key={index} className="flex items-start gap-3 p-3 rounded-lg bg-accent/5 border border-accent/10">
                  <Check className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-foreground font-semibold block">{item.text}</span>
                    <span className="text-foreground/60 text-sm">{item.subtext}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Not included */}
          <div className="glass-card p-6 md:p-8 border-border">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-foreground/50" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground/70">Not Included —</h3>
                <p className="text-xs text-foreground/50">এগুলো আলাদা</p>
              </div>
            </div>
            <ul className="space-y-4">
              {notIncluded.map((item, index) => (
                <li key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 border border-border">
                  <X className="w-5 h-5 text-foreground/40 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-foreground/70 font-semibold block">{item.text}</span>
                    <span className="text-foreground/50 text-sm">{item.subtext}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManagementHighlight;
