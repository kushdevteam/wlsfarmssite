import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownTimerProps {
  launchDate?: Date;
}

export function CountdownTimer({ launchDate }: CountdownTimerProps) {
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Default launch date is December 6th, 2025 if not provided
    const targetDate = launchDate || (() => {
      const date = new Date('2025-12-06T00:00:00');
      return date;
    })();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance < 0) {
        setTimeRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeRemaining({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [launchDate]);

  const timeUnits = [
    { label: "Days", value: timeRemaining.days, testId: "countdown-days" },
    { label: "Hours", value: timeRemaining.hours, testId: "countdown-hours" },
    { label: "Minutes", value: timeRemaining.minutes, testId: "countdown-minutes" },
    { label: "Seconds", value: timeRemaining.seconds, testId: "countdown-seconds" }
  ];

  return (
    <div className="mb-12" data-testid="countdown-timer">
      <motion.h2 
        className="text-2xl md:text-3xl font-display font-semibold text-primary mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Launching In
      </motion.h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-3xl mx-auto">
        {timeUnits.map((unit, index) => (
          <motion.div
            key={unit.label}
            className="countdown-card rounded-xl p-6 md:p-8 animate-pulse-subtle"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              duration: 0.6, 
              delay: 0.4 + index * 0.1,
              ease: "easeOut"
            }}
            style={{ animationDelay: `${index * 0.5}s` }}
            data-testid={unit.testId}
          >
            <motion.div
              className={`text-4xl md:text-5xl font-display font-bold countdown-animate ${
                unit.label === "Seconds" ? "text-accent" : "text-primary"
              }`}
              key={unit.value} // This will trigger re-render on value change
              initial={{ scale: 1.1, color: "var(--accent)" }}
              animate={{ 
                scale: 1, 
                color: unit.label === "Seconds" ? "var(--accent)" : "var(--primary)" 
              }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {unit.value.toString().padStart(2, '0')}
            </motion.div>
            <div className="text-sm md:text-base font-medium text-muted-foreground uppercase tracking-wider mt-2">
              {unit.label}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
