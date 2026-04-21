import { Button } from "@/components/ui/button";
import { CalendarDays, Plus } from "lucide-react";
import { useState } from "react";
import { AddEditClassModal } from "../components/AddEditClassModal";
import { ConfirmDeleteDialog } from "../components/ConfirmDeleteDialog";
import { Layout } from "../components/Layout";
import { useClasses } from "../store/useClasses";
import type { ClassEntry, ClassInput } from "../types";
import {
  COLOR_BG_SOLIDS,
  COLOR_DOT_CLASSES,
  DAY_NAMES,
  DAY_SHORT,
} from "../types";
import { RemindersPanel } from "./RemindersPanel";
import { TodaySection } from "./TodaySection";

// Time grid: 08:00–20:00, 30-min intervals
const GRID_START = 8 * 60;
const GRID_END = 20 * 60;
const SLOT_MINUTES = 30;
const TOTAL_SLOTS = (GRID_END - GRID_START) / SLOT_MINUTES; // 24
const SLOT_HEIGHT = 56; // px per 30-min slot

function timeToMinutes(t: string): number {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

function minutesToLabel(total: number): string {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

interface GridClassCardProps {
  entry: ClassEntry;
  onEdit: (e: ClassEntry) => void;
}

function GridClassCard({ entry, onEdit }: GridClassCardProps) {
  const startMin = Math.max(timeToMinutes(entry.startTime), GRID_START);
  const endMin = Math.min(timeToMinutes(entry.endTime), GRID_END);
  const slots = Math.max(1, (endMin - startMin) / SLOT_MINUTES);
  const top = ((startMin - GRID_START) / SLOT_MINUTES) * SLOT_HEIGHT;
  const height = slots * SLOT_HEIGHT - 4;

  const bg = COLOR_BG_SOLIDS[entry.colorIndex] ?? COLOR_BG_SOLIDS[0];
  const dot = COLOR_DOT_CLASSES[entry.colorIndex] ?? COLOR_DOT_CLASSES[0];

  return (
    <button
      type="button"
      data-ocid={`timetable_grid.class_card.${entry.id}`}
      onClick={() => onEdit(entry)}
      title={`${entry.subject}\n${entry.startTime}–${entry.endTime}\n${entry.instructor}`}
      className={`absolute left-1 right-1 rounded-md px-2 py-1 border text-left ${bg} border-current/20 transition-smooth hover:shadow-elevated focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none cursor-pointer overflow-hidden`}
      style={{ top, height }}
    >
      <div className="flex items-start gap-1.5 min-w-0">
        <span className={`w-2 h-2 rounded-full shrink-0 mt-0.5 ${dot}`} />
        <div className="min-w-0">
          <p className="text-[11px] font-display font-semibold text-foreground truncate leading-tight">
            {entry.subject}
          </p>
          <p className="text-[10px] font-mono text-muted-foreground leading-tight">
            {entry.startTime}–{entry.endTime}
          </p>
          {height >= 60 && (
            <p className="text-[10px] text-muted-foreground/70 truncate leading-tight mt-0.5">
              {entry.instructor}
            </p>
          )}
        </div>
      </div>
    </button>
  );
}

const DAY_INDICES = [0, 1, 2, 3, 4, 5, 6] as const;

export default function TimetablePage() {
  const { classes, addClass, updateClass, deleteClass } = useClasses();

  const [modalOpen, setModalOpen] = useState(false);
  const [editEntry, setEditEntry] = useState<ClassEntry | null>(null);
  const [preselectedDay, setPreselectedDay] = useState<number | undefined>(
    undefined,
  );
  const [deleteId, setDeleteId] = useState<bigint | null>(null);

  const deleteTarget = classes.find((c) => c.id === deleteId);
  const todayDayIndex = (new Date().getDay() + 6) % 7;
  const gridTotalHeight = TOTAL_SLOTS * SLOT_HEIGHT;

  function openAdd(day?: number) {
    setEditEntry(null);
    setPreselectedDay(day);
    setModalOpen(true);
  }

  function handleEdit(entry: ClassEntry) {
    setEditEntry(entry);
    setPreselectedDay(undefined);
    setModalOpen(true);
  }

  function handleSave(input: ClassInput) {
    if (editEntry) {
      updateClass(editEntry.id, input);
    } else {
      addClass(input);
    }
    setModalOpen(false);
    setEditEntry(null);
    setPreselectedDay(undefined);
  }

  function handleDelete(id: bigint) {
    setDeleteId(id);
  }

  function confirmDelete() {
    if (deleteId != null) deleteClass(deleteId);
    setDeleteId(null);
  }

  return (
    <Layout onAddClass={() => openAdd()}>
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Main column */}
        <div className="flex-1 min-w-0 space-y-6">
          <TodaySection
            onAdd={() => openAdd()}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

          {/* Weekly Timetable Grid */}
          <section data-ocid="timetable_grid.section">
            <div className="flex items-center gap-2 mb-3">
              <CalendarDays className="w-5 h-5 text-primary" />
              <h2 className="font-display font-bold text-xl text-foreground">
                Weekly Timetable
              </h2>
            </div>

            <div className="rounded-xl border border-border bg-card shadow-card overflow-x-auto">
              {/* Day header row */}
              <div
                className="grid border-b border-border sticky top-0 bg-card z-10"
                style={{
                  gridTemplateColumns: "52px repeat(7, minmax(120px, 1fr))",
                }}
              >
                <div className="border-r border-border bg-muted/30" />
                {DAY_INDICES.map((dayIdx) => (
                  <div
                    key={dayIdx}
                    data-ocid={`timetable_grid.day_${dayIdx}.tab`}
                    className={`border-r last:border-r-0 border-border ${
                      dayIdx === todayDayIndex ? "bg-primary/10" : "bg-muted/30"
                    }`}
                  >
                    <div className="flex items-center justify-between px-2 py-2">
                      <div>
                        <p
                          className={`text-xs font-display font-bold ${
                            dayIdx === todayDayIndex
                              ? "text-primary"
                              : "text-muted-foreground"
                          }`}
                        >
                          {DAY_SHORT[dayIdx]}
                        </p>
                        {dayIdx === todayDayIndex && (
                          <p className="text-[9px] text-primary font-medium uppercase tracking-wider leading-tight">
                            Today
                          </p>
                        )}
                      </div>
                      <Button
                        data-ocid={`timetable_grid.day_${dayIdx}.add_button`}
                        type="button"
                        size="icon"
                        variant="ghost"
                        className="w-5 h-5 rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 p-0"
                        onClick={() => openAdd(dayIdx)}
                        aria-label={`Add class on ${DAY_NAMES[dayIdx]}`}
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Time axis + day columns */}
              <div
                className="grid"
                style={{
                  gridTemplateColumns: "52px repeat(7, minmax(120px, 1fr))",
                }}
              >
                {/* Left time axis */}
                <div
                  className="border-r border-border relative"
                  style={{ height: gridTotalHeight }}
                >
                  {Array.from({ length: TOTAL_SLOTS + 1 }, (_, i) => {
                    const minVal = GRID_START + i * SLOT_MINUTES;
                    const isHour = i % 2 === 0;
                    return (
                      <div
                        key={minutesToLabel(minVal)}
                        className="absolute right-0 pr-1.5 flex items-start justify-end"
                        style={{
                          top: i * SLOT_HEIGHT - 6,
                          height: SLOT_HEIGHT,
                        }}
                      >
                        {isHour && (
                          <span className="text-[9px] font-mono text-muted-foreground/55 leading-none mt-1.5">
                            {minutesToLabel(minVal)}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Day columns */}
                {DAY_INDICES.map((dayIdx) => {
                  const dayClasses = classes
                    .filter((c) => {
                      if (c.day !== dayIdx) return false;
                      const start = timeToMinutes(c.startTime);
                      const end = timeToMinutes(c.endTime);
                      return start < GRID_END && end > GRID_START;
                    })
                    .sort((a, b) => a.startTime.localeCompare(b.startTime));

                  return (
                    <div
                      key={dayIdx}
                      data-ocid={`timetable_grid.day_${dayIdx}.list`}
                      className={`border-r last:border-r-0 border-border relative ${
                        dayIdx === todayDayIndex ? "bg-primary/[0.03]" : ""
                      }`}
                      style={{ height: gridTotalHeight }}
                    >
                      {/* Horizontal grid lines */}
                      {Array.from({ length: TOTAL_SLOTS }, (_, i) => {
                        const minVal = GRID_START + i * SLOT_MINUTES;
                        return (
                          <div
                            key={minutesToLabel(minVal)}
                            className={`absolute left-0 right-0 border-t pointer-events-none ${
                              i % 2 === 0
                                ? "border-border/40"
                                : "border-border/15"
                            }`}
                            style={{ top: i * SLOT_HEIGHT }}
                          />
                        );
                      })}

                      {/* Empty state */}
                      {dayClasses.length === 0 && (
                        <div
                          className="absolute inset-0 flex items-center justify-center pointer-events-none"
                          style={{ top: gridTotalHeight * 0.4 }}
                        >
                          <p className="text-[9px] text-muted-foreground/20 font-medium">
                            No classes
                          </p>
                        </div>
                      )}

                      {/* Class cards */}
                      {dayClasses.map((entry) => (
                        <GridClassCard
                          key={String(entry.id)}
                          entry={entry}
                          onEdit={handleEdit}
                        />
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="lg:w-72 shrink-0">
          <RemindersPanel onAdd={() => openAdd()} />
        </aside>
      </div>

      <AddEditClassModal
        open={modalOpen}
        editEntry={editEntry}
        defaultDay={preselectedDay}
        onClose={() => {
          setModalOpen(false);
          setEditEntry(null);
          setPreselectedDay(undefined);
        }}
        onSave={handleSave}
      />

      <ConfirmDeleteDialog
        open={deleteId != null}
        subjectName={deleteTarget?.subject}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />
    </Layout>
  );
}
