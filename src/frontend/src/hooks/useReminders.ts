import { useMemo } from "react";
import { useClasses } from "../store/useClasses";
import type { ClassEntry, ClassStatus } from "../types";

function timeToMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

export function getClassStatus(entry: ClassEntry): ClassStatus {
  const now = new Date();
  const todayDay = (now.getDay() + 6) % 7; // 0=Mon
  if (entry.day !== todayDay) return "upcoming";

  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const start = timeToMinutes(entry.startTime);
  const end = timeToMinutes(entry.endTime);

  if (currentMinutes < start) return "upcoming";
  if (currentMinutes <= end) return "in-progress";
  return "completed";
}

export function getMinutesUntilClass(entry: ClassEntry): number {
  const now = new Date();
  const todayDay = (now.getDay() + 6) % 7;
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const dayDiff = (entry.day - todayDay + 7) % 7;
  const startMinutes = timeToMinutes(entry.startTime);
  return dayDiff * 24 * 60 + startMinutes - currentMinutes;
}

export function useReminders() {
  const { classes } = useClasses();

  return useMemo(() => {
    const now = new Date();
    const todayDay = (now.getDay() + 6) % 7;
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    return classes
      .filter((c) => {
        const dayDiff = (c.day - todayDay + 7) % 7;
        const startMinutes = timeToMinutes(c.startTime);
        // Only future classes (within next 7 days)
        return dayDiff > 0 || (dayDiff === 0 && startMinutes > currentMinutes);
      })
      .sort((a, b) => getMinutesUntilClass(a) - getMinutesUntilClass(b))
      .slice(0, 3);
  }, [classes]);
}

export function useTodayClasses() {
  const { classes } = useClasses();

  return useMemo(() => {
    const todayDay = (new Date().getDay() + 6) % 7;
    return classes
      .filter((c) => c.day === todayDay)
      .sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime));
  }, [classes]);
}
