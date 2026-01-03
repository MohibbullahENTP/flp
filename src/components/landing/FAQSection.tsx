import { HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const defaultFaqs = [
  {
    question: "ম্যানেজমেন্ট ফ্রি কেন?",
    answer: "আমরা Bangladesh launch করছি এবং শুরুতে reviews ও testimonials সংগ্রহ করতে চাই। তাই এই special support-heavy অফার—আপনি সুবিধা পাবেন, আমরা feedback পাবো।",
  },
  {
    question: "আমি কি নিজে এডিট করতে পারবো?",
    answer: "হ্যাঁ, WordPress ড্যাশবোর্ড অ্যাক্সেস আপনার থাকবে। তবে টেকনিক্যাল কাজ আমরা handle করবো যাতে কিছু ভেঙে না যায়।",
  },
  {
    question: "ডেলিভারি টাইম কতো?",
    answer: "সাধারণত ৭–১৪ কার্যদিবসের মধ্যে, প্রোডাক্ট সংখ্যা ও content availability অনুযায়ী। Pro/Enterprise এ কিছুটা বেশি সময় লাগতে পারে।",
  },
];

const FAQSection = () => {
  const { data: settings } = useSiteSettings();
  const faqs = settings?.faq?.items?.length ? settings.faq.items : defaultFaqs;

  return (
    <section className="section-spacing relative">
      <div className="section-container">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/20 text-primary border border-primary/30 mb-4">
            <HelpCircle className="w-3 h-3" />
            FAQ
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
            সচরাচর জিজ্ঞাসা (FAQ)
          </h2>
          <p className="text-foreground/70 max-w-xl mx-auto">
            আপনার প্রশ্নের উত্তর এখানে পাবেন
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="glass-card px-6 border-border data-[state=open]:border-primary/50 transition-colors"
              >
                <AccordionTrigger className="text-left hover:no-underline py-5">
                  <span className="font-bold text-foreground">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-foreground/80 pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
