import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, BellOff, CalendarDays, Plus, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useCountdown } from "../hooks/useCountdown";
import { useReminders } from "../hooks/useReminders";
import { useClasses } from "../store/useClasses";
import type { ClassEntry } from "../types";
import { COLOR_DOT_CLASSES, DAY_NAMES, DAY_SHORT } from "../types";

interface ReminderCardProps {
  entry: ClassEntry;
  index: number;
  onDismiss: (id: bigint) => void;
}

function ReminderCard({ entry, index, onDismiss }: ReminderCardProps) {
  const countdown = useCountdown(entry.startTime, entry.day);
  const dot = COLOR_DOT_CLASSES[entry.colorIndex] ?? COLOR_DOT_CLASSES[0];

  return (
    <div
      data-ocid={`reminders.item.${index}`}
      className="rounded-lg border border-border bg-background/60 p-3 group relative transition-smooth hover:shadow-card"
    >
      <button
        type="button"
        data-ocid={`reminders.dismiss_button.${index}`}
        onClick={() => onDismiss(entry.id)}
        aria-label="Dismiss reminder"
        className="absolute top-2 right-2 w-5 h-5 rounded-full bg-muted/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth hover:bg-destructive/10 hover:text-destructive text-muted-foreground"
      >
        <X className="w-3 h-3" />
      </button>

      <div className="flex items-start gap-3 pr-5">
        <span
          className={`w-2.5 h-2.5 rounded-full mt-1 shrink-0 ${dot}`}
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-display font-semibold text-foreground truncate leading-tight">
            {entry.subject}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {DAY_NAMES[entry.day]} · {entry.startTime}–{entry.endTime}
          </p>
          {entry.instructor && (
            <p className="text-xs text-muted-foreground/70 truncate mt-0.5">
              {entry.instructor}
            </p>
          )}
        </div>
      </div>

      <div className="mt-2 flex justify-end">
        <Badge
          variant="outline"
          className="text-[10px] font-mono bg-muted/40 border-border text-muted-foreground"
        >
          in {countdown}
        </Badge>
      </div>
    </div>
  );
}

interface RemindersPanelProps {
  onAdd: () => void;
}

export function RemindersPanel({ onAdd }: RemindersPanelProps) {
  const reminders = useReminders();
  const { classes } = useClasses();
  const [dismissed, setDismissed] = useState<Set<bigint>>(new Set());
  const [notifPermission, setNotifPermission] = useState<
    NotificationPermission | "unsupported"
  >(
    typeof Notification !== "undefined"
      ? Notification.permission
      : "unsupported",
  );
  const firedRef = useRef<Set<string>>(new Set());

  // Request notification permission on mount
  useEffect(() => {
    if (
      typeof Notification !== "undefined" &&
      Notification.permission === "default"
    ) {
      Notification.requestPermission().then((perm) => {
        setNotifPermission(perm);
      });
    }
  }, []);

  // Fire browser notifications 15 min before class
  useEffect(() => {
    if (notifPermission !== "granted") return;

    const id = setInterval(() => {
      const now = new Date();
      const todayDay = (now.getDay() + 6) % 7;
      const currentMinutes = now.getHours() * 60 + now.getMinutes();

      for (const entry of classes) {
        const dayDiff = (entry.day - todayDay + 7) % 7;
        const [h, m] = entry.startTime.split(":").map(Number);
        const startMinutes = h * 60 + m;
        const minsUntil = dayDiff * 24 * 60 + startMinutes - currentMinutes;

        // Fire at exactly 15 min window (14–16 min)
        if (minsUntil >= 14 && minsUntil <= 16) {
          const key = `${entry.id}-${entry.startTime}-${now.toDateString()}`;
          if (!firedRef.current.has(key)) {
            firedRef.current.add(key);
            new Notification(`Class starting soon: ${entry.subject}`, {
              body: `${DAY_SHORT[entry.day]} at ${entry.startTime} — ${entry.instructor}`,
              icon: "/favicon.ico",
            });
          }
        }
      }
    }, 60_000);

    return () => clearInterval(id);
  }, [classes, notifPermission]);

  function handleDismiss(id: bigint) {
    setDismissed((prev) => new Set(prev).add(id));
  }

  const visible = reminders.filter((r) => !dismissed.has(r.id));

  // Quick stats
  const weekdayCount = classes.filter((c) => c.day < 5).length;
  const weekendCount = classes.filter((c) => c.day >= 5).length;

  return (
    <div className="space-y-4">
      {/* Reminders card */}
      <div
        data-ocid="reminders.section"
        className="rounded-xl border border-border bg-card shadow-card p-4"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-primary" />
            <h2 className="font-display font-bold text-base text-foreground">
              Upcoming Reminders
            </h2>
          </div>
          {notifPermission === "denied" && (
            <span
              title="Notifications blocked"
              className="text-muted-foreground/50"
            >
              <BellOff className="w-4 h-4" />
            </span>
          )}
          {notifPermission === "granted" && (
            <Badge
              variant="outline"
              className="text-[10px] bg-secondary/10 border-secondary/30 text-secondary"
            >
              Alerts on
            </Badge>
          )}
        </div>

        {visible.length === 0 ? (
          <div
            data-ocid="reminders.empty_state"
            className="py-6 flex flex-col items-center gap-2 text-center"
          >
            <CalendarDays className="w-8 h-8 text-muted-foreground/30" />
            <p className="text-sm text-muted-foreground leading-snug">
              No upcoming classes
              <br />
              in the next 7 days.
            </p>
            <Button
              data-ocid="reminders.add_class_button"
              onClick={onAdd}
              size="sm"
              variant="outline"
              className="mt-1 gap-1.5 border-primary/40 text-primary hover:bg-primary/10 text-xs"
            >
              <Plus className="w-3 h-3" />
              Add a class
            </Button>
          </div>
        ) : (
          <div className="space-y-2">
            {visible.map((entry, i) => (
              <ReminderCard
                key={String(entry.id)}
                entry={entry}
                index={i + 1}
                onDismiss={handleDismiss}
              />
            ))}
          </div>
        )}
      </div>

      {/* This Week stats */}
      <div className="rounded-xl border border-border bg-card shadow-card p-4">
        <h3 className="font-display font-bold text-sm text-foreground mb-3">
          This Week
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-primary/10 p-3 text-center">
            <p className="font-display font-bold text-2xl text-primary leading-none">
              {weekdayCount}
            </p>
            <p className="text-[11px] text-muted-foreground mt-1">Weekday</p>
          </div>
          <div className="rounded-lg bg-secondary/10 p-3 text-center">
            <p className="font-display font-bold text-2xl text-secondary leading-none">
              {weekendCount}
            </p>
            <p className="text-[11px] text-muted-foreground mt-1">Weekend</p>
          </div>
        </div>
        <div className="mt-2 rounded-lg bg-muted/40 p-3 text-center">
          <p className="font-display font-bold text-2xl text-foreground leading-none">
            {classes.length}
          </p>
          <p className="text-[11px] text-muted-foreground mt-1">
            Total classes
          </p>
        </div>
      </div>
    </div>
  );
}
