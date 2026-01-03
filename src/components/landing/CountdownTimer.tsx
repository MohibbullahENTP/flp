import { useState, useEffect } from "react";
import { Clock } from "lucide-react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date("2026-01-31T23:59:59").getTime();

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimeBlock = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="glass-card px-3 py-2 md:px-4 md:py-3 min-w-[50px] md:min-w-[60px] text-center border-primary/30">
        <span className="text-xl md:text-2xl font-bold text-foreground">
          {value.toString().padStart(2, "0")}
        </span>
      </div>
      <span className="text-xs text-foreground/60 mt-1 font-medium">{label}</span>
    </div>
  );

  return (
    <div className="glass-card p-6 max-w-xl mx-auto border-primary/30">
      <div className="flex flex-col items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-destructive/20 border border-destructive/30">
          <Clock className="w-4 h-4 text-destructive" />
          <span className="text-sm font-semibold text-destructive">অফার শেষ হচ্ছে</span>
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <TimeBlock value={timeLeft.days} label="দিন" />
          <span className="text-xl font-bold text-primary mt-[-20px]">:</span>
          <TimeBlock value={timeLeft.hours} label="ঘণ্টা" />
          <span className="text-xl font-bold text-primary mt-[-20px]">:</span>
          <TimeBlock value={timeLeft.minutes} label="মিনিট" />
          <span className="text-xl font-bold text-primary mt-[-20px]">:</span>
          <TimeBlock value={timeLeft.seconds} label="সেকেন্ড" />
        </div>
        <p className="text-sm text-foreground/70 font-medium">৩১ জানুয়ারি, ২০২৬ পর্যন্ত</p>
      </div>
    </div>
  );
};

export default CountdownTimer;
