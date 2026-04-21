import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Edit2, Trash2, User } from "lucide-react";
import type { ClassEntry, ClassStatus } from "../types";
import { COLOR_BG_SOLIDS, COLOR_DOT_CLASSES } from "../types";

interface ClassCardProps {
  entry: ClassEntry;
  status?: ClassStatus;
  countdown?: string;
  showActions?: boolean;
  compact?: boolean;
  index?: number;
  onEdit?: (entry: ClassEntry) => void;
  onDelete?: (id: bigint) => void;
}

const STATUS_CONFIG: Record<
  ClassStatus,
  { label: string; className: string; dotClass: string }
> = {
  "in-progress": {
    label: "Live Now",
    className: "bg-secondary/20 text-secondary border-secondary/40",
    dotClass: "bg-secondary status-pulse",
  },
  upcoming: {
    label: "Upcoming",
    className: "bg-muted text-muted-foreground border-border",
    dotClass: "bg-muted-foreground",
  },
  completed: {
    label: "Done",
    className: "bg-muted/60 text-muted-foreground/70 border-border/50",
    dotClass: "bg-muted-foreground/50",
  },
};

export function ClassCard({
  entry,
  status,
  countdown,
  showActions = false,
  compact = false,
  index,
  onEdit,
  onDelete,
}: ClassCardProps) {
  const ocidBase = `class_card${index !== undefined ? `.${index}` : ""}`;
  const bg = COLOR_BG_SOLIDS[entry.colorIndex] ?? COLOR_BG_SOLIDS[0];
  const dot = COLOR_DOT_CLASSES[entry.colorIndex] ?? COLOR_DOT_CLASSES[0];
  const statusCfg = status ? STATUS_CONFIG[status] : null;

  return (
    <div
      data-ocid={ocidBase}
      className={`class-card border ${bg} shadow-card group relative ${
        compact ? "py-2 px-3" : "p-4"
      }`}
    >
      {/* Top row: subject + status */}
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${dot}`} />
          <h3
            className={`font-display font-semibold text-foreground leading-tight min-w-0 ${
              compact ? "text-sm" : "text-base"
            } truncate`}
          >
            {entry.subject}
          </h3>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {statusCfg && (
            <div className="flex items-center gap-1.5">
              {status === "in-progress" && (
                <span
                  className={`w-2 h-2 rounded-full ${statusCfg.dotClass}`}
                />
              )}
              <Badge
                variant="outline"
                className={`text-[10px] font-semibold px-1.5 py-0.5 leading-none uppercase tracking-wide ${statusCfg.className}`}
              >
                {statusCfg.label}
              </Badge>
            </div>
          )}
          {countdown && status !== "completed" && (
            <span className="text-[11px] font-mono text-muted-foreground whitespace-nowrap">
              {status === "in-progress"
                ? `Ends in ${countdown}`
                : `Starts in ${countdown}`}
            </span>
          )}
        </div>
      </div>

      {/* Time */}
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
        <Clock className="w-3 h-3 shrink-0" />
        <span className="font-mono">
          {entry.startTime} – {entry.endTime}
        </span>
      </div>

      {/* Instructor */}
      {!compact && (
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <User className="w-3 h-3 shrink-0" />
          <span className="truncate">{entry.instructor}</span>
        </div>
      )}

      {/* Action buttons */}
      {showActions && (
        <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-smooth">
          {onEdit && (
            <Button
              data-ocid={`${ocidBase}.edit_button`}
              size="icon"
              variant="ghost"
              className="w-7 h-7 hover:bg-background/70"
              onClick={() => onEdit(entry)}
              aria-label="Edit class"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </Button>
          )}
          {onDelete && (
            <Button
              data-ocid={`${ocidBase}.delete_button`}
              size="icon"
              variant="ghost"
              className="w-7 h-7 hover:bg-destructive/10 hover:text-destructive"
              onClick={() => onDelete(entry.id)}
              aria-label="Delete class"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
