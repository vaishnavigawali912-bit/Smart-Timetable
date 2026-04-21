import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, CalendarDays, Clock, Plus } from "lucide-react";
import { ClassCard } from "../components/ClassCard";
import {
  getClassStatus,
  getMinutesUntilClass,
  useTodayClasses,
} from "../hooks/useReminders";
import type { ClassEntry } from "../types";

interface TodaySectionProps {
  onAdd: () => void;
  onEdit: (entry: ClassEntry) => void;
  onDelete: (id: bigint) => void;
}

function formatCountdown(mins: number): string {
  if (mins <= 0) return "Now";
  if (mins < 60) return `${Math.round(mins)}m`;
  const h = Math.floor(mins / 60);
  const m = Math.round(mins % 60);
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export function TodaySection({ onAdd, onEdit, onDelete }: TodaySectionProps) {
  const todayClasses = useTodayClasses();
  const today = new Date();
  const dayName = today.toLocaleDateString("en-US", { weekday: "long" });
  const fullDate = today.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const completedCount = todayClasses.filter(
    (c) => getClassStatus(c) === "completed",
  ).length;
  const inProgressCount = todayClasses.filter(
    (c) => getClassStatus(c) === "in-progress",
  ).length;

  return (
    <section data-ocid="today_schedule.section" className="space-y-3">
      {/* Header card */}
      <div className="rounded-xl border border-border bg-card shadow-card px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center shrink-0">
            <CalendarDays className="w-5 h-5 text-primary" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display font-bold text-lg text-foreground leading-tight">
              {dayName}
            </h2>
            <p className="text-xs text-muted-foreground">{fullDate}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {todayClasses.length > 0 && (
            <>
              <Badge
                variant="outline"
                className="gap-1.5 bg-muted/40 border-border text-muted-foreground text-xs font-medium"
              >
                <BookOpen className="w-3 h-3" />
                {todayClasses.length}{" "}
                {todayClasses.length === 1 ? "class" : "classes"}
              </Badge>
              {inProgressCount > 0 && (
                <Badge
                  variant="outline"
                  className="gap-1.5 bg-secondary/15 border-secondary/40 text-secondary text-xs font-medium"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary status-pulse" />
                  Live
                </Badge>
              )}
              {completedCount > 0 && (
                <Badge
                  variant="outline"
                  className="bg-muted/60 border-border/50 text-muted-foreground text-xs font-medium"
                >
                  {completedCount} done
                </Badge>
              )}
            </>
          )}
          <Button
            data-ocid="today_schedule.add_class_button"
            onClick={onAdd}
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90 gap-1.5 shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Add Class</span>
          </Button>
        </div>
      </div>

      {/* Class list or empty state */}
      {todayClasses.length === 0 ? (
        <div
          data-ocid="today_schedule.empty_state"
          className="rounded-xl border border-dashed border-border bg-muted/20 py-12 flex flex-col items-center gap-3 text-center px-6"
        >
          <div className="w-16 h-16 rounded-2xl bg-muted/60 flex items-center justify-center">
            <Clock className="w-8 h-8 text-muted-foreground/40" />
          </div>
          <div>
            <p className="font-display font-semibold text-foreground mb-1">
              No classes today
            </p>
            <p className="text-sm text-muted-foreground max-w-xs">
              Enjoy your free day, or add a class to your schedule to get
              started.
            </p>
          </div>
          <Button
            data-ocid="today_schedule.empty_add_button"
            onClick={onAdd}
            size="sm"
            variant="outline"
            className="mt-1 gap-1.5 border-primary/40 text-primary hover:bg-primary/10"
          >
            <Plus className="w-4 h-4" />
            Add a class
          </Button>
        </div>
      ) : (
        <div className="space-y-2">
          {todayClasses.map((entry, i) => {
            const status = getClassStatus(entry);
            const mins = getMinutesUntilClass(entry);
            let countdown: string | undefined;
            if (status === "in-progress") {
              const now = new Date();
              const [eh, em] = entry.endTime.split(":").map(Number);
              const minsLeft =
                eh * 60 + em - now.getHours() * 60 - now.getMinutes();
              countdown = formatCountdown(minsLeft);
            } else if (status === "upcoming") {
              countdown = formatCountdown(mins);
            }
            return (
              <ClassCard
                key={String(entry.id)}
                entry={entry}
                status={status}
                countdown={countdown}
                showActions
                index={i + 1}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
