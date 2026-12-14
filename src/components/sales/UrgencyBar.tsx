import { useEffect, useState } from "react";
import { Zap } from "lucide-react";

const TIME_ZONE = "America/Sao_Paulo";

function getTodayLabel() {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: TIME_ZONE,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date());
}

export function UrgencyBar() {
  const [today, setToday] = useState(getTodayLabel);

  useEffect(() => {
    const timer = window.setInterval(() => setToday(getTodayLabel()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="w-full bg-[#1F6F6B] px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wide text-white md:text-sm">
      <p className="flex items-center justify-center gap-2">
        <Zap className="size-4 shrink-0 fill-[#F5A623] text-[#F5A623]" aria-hidden="true" />
        <span>
          Oferta especial disponível apenas hoje{" "}
          <span suppressHydrationWarning>{today}</span>
        </span>
      </p>
    </div>
  );
}
