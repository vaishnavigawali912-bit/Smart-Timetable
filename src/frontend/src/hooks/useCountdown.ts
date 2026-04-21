import { useEffect, useState } from "react";

function formatCountdown(totalMinutes: number): string {
  if (totalMinutes <= 0) return "Now";
  if (totalMinutes < 60) return `${Math.round(totalMinutes)}m`;
  const h = Math.floor(totalMinutes / 60);
  const m = Math.round(totalMinutes % 60);
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export function useCountdown(targetTime: string, targetDay: number): string {
  const [label, setLabel] = useState<string>(() =>
    compute(targetTime, targetDay),
  );

  useEffect(() => {
    const id = setInterval(
      () => setLabel(compute(targetTime, targetDay)),
      30_000,
    );
    return () => clearInterval(id);
  }, [targetTime, targetDay]);

  return label;
}

function compute(targetTime: string, targetDay: number): string {
  const now = new Date();
  const todayDay = (now.getDay() + 6) % 7;
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const [h, m] = targetTime.split(":").map(Number);
  const startMinutes = h * 60 + m;
  const dayDiff = (targetDay - todayDay + 7) % 7;
  const total = dayDiff * 24 * 60 + startMinutes - currentMinutes;
  return formatCountdown(total);
}
