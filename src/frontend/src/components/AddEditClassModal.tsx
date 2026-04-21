import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect, useState } from "react";
import type { ClassEntry, ClassFormValues, ClassInput } from "../types";
import { COLOR_DOT_CLASSES, COLOR_LABELS, DAY_NAMES } from "../types";

interface AddEditClassModalProps {
  open: boolean;
  editEntry?: ClassEntry | null;
  defaultDay?: number;
  onClose: () => void;
  onSave: (input: ClassInput) => void;
}

const EMPTY_FORM: ClassFormValues = {
  subject: "",
  day: "0",
  startTime: "09:00",
  endTime: "10:30",
  instructor: "",
  colorIndex: "0",
};

function toFormValues(entry: ClassEntry): ClassFormValues {
  return {
    subject: entry.subject,
    day: String(entry.day),
    startTime: entry.startTime,
    endTime: entry.endTime,
    instructor: entry.instructor,
    colorIndex: String(entry.colorIndex),
  };
}

export function AddEditClassModal({
  open,
  editEntry,
  defaultDay,
  onClose,
  onSave,
}: AddEditClassModalProps) {
  const [form, setForm] = useState<ClassFormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<ClassFormValues>>({});

  useEffect(() => {
    if (open) {
      if (editEntry) {
        setForm(toFormValues(editEntry));
      } else {
        setForm({
          ...EMPTY_FORM,
          day: defaultDay !== undefined ? String(defaultDay) : "0",
        });
      }
      setErrors({});
    }
  }, [open, editEntry, defaultDay]);

  function setField(key: keyof ClassFormValues, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate(): boolean {
    const e: Partial<ClassFormValues> = {};
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (!form.instructor.trim()) e.instructor = "Instructor is required";
    if (!form.startTime) e.startTime = "Start time is required";
    if (!form.endTime) e.endTime = "End time is required";
    if (form.startTime && form.endTime && form.endTime <= form.startTime) {
      e.endTime = "End time must be after start time";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    onSave({
      subject: form.subject.trim(),
      day: Number(form.day),
      startTime: form.startTime,
      endTime: form.endTime,
      instructor: form.instructor.trim(),
      colorIndex: Number(form.colorIndex),
    });
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        data-ocid="add_edit_class.dialog"
        className="sm:max-w-md font-body"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            {editEntry ? "Edit Class" : "Add New Class"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Subject */}
          <div className="space-y-1.5">
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              data-ocid="add_edit_class.subject.input"
              placeholder="e.g. CS301: Algorithms"
              value={form.subject}
              onChange={(e) => setField("subject", e.target.value)}
              className={errors.subject ? "border-destructive" : ""}
            />
            {errors.subject && (
              <p
                data-ocid="add_edit_class.subject.field_error"
                className="text-xs text-destructive"
              >
                {errors.subject}
              </p>
            )}
          </div>

          {/* Day */}
          <div className="space-y-1.5">
            <Label>Day</Label>
            <Select value={form.day} onValueChange={(v) => setField("day", v)}>
              <SelectTrigger data-ocid="add_edit_class.day.select">
                <SelectValue placeholder="Select day" />
              </SelectTrigger>
              <SelectContent>
                {DAY_NAMES.map((name) => (
                  <SelectItem
                    key={name}
                    value={String(DAY_NAMES.indexOf(name))}
                  >
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Times */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="startTime">Start Time</Label>
              <Input
                id="startTime"
                data-ocid="add_edit_class.start_time.input"
                type="time"
                value={form.startTime}
                onChange={(e) => setField("startTime", e.target.value)}
                className={errors.startTime ? "border-destructive" : ""}
              />
              {errors.startTime && (
                <p
                  data-ocid="add_edit_class.start_time.field_error"
                  className="text-xs text-destructive"
                >
                  {errors.startTime}
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="endTime">End Time</Label>
              <Input
                id="endTime"
                data-ocid="add_edit_class.end_time.input"
                type="time"
                value={form.endTime}
                onChange={(e) => setField("endTime", e.target.value)}
                className={errors.endTime ? "border-destructive" : ""}
              />
              {errors.endTime && (
                <p
                  data-ocid="add_edit_class.end_time.field_error"
                  className="text-xs text-destructive"
                >
                  {errors.endTime}
                </p>
              )}
            </div>
          </div>

          {/* Instructor */}
          <div className="space-y-1.5">
            <Label htmlFor="instructor">Instructor</Label>
            <Input
              id="instructor"
              data-ocid="add_edit_class.instructor.input"
              placeholder="e.g. Prof. Joshy"
              value={form.instructor}
              onChange={(e) => setField("instructor", e.target.value)}
              className={errors.instructor ? "border-destructive" : ""}
            />
            {errors.instructor && (
              <p
                data-ocid="add_edit_class.instructor.field_error"
                className="text-xs text-destructive"
              >
                {errors.instructor}
              </p>
            )}
          </div>

          {/* Color picker */}
          <div className="space-y-1.5">
            <Label>Color</Label>
            <div className="flex gap-2">
              {COLOR_LABELS.map((label, i) => (
                <button
                  key={label}
                  type="button"
                  data-ocid={`add_edit_class.color_${i}.toggle`}
                  onClick={() => setField("colorIndex", String(i))}
                  aria-label={`Color: ${label}`}
                  className={`w-8 h-8 rounded-full ${COLOR_DOT_CLASSES[i]} transition-smooth ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    form.colorIndex === String(i)
                      ? "ring-2 ring-offset-2 ring-foreground scale-110"
                      : "opacity-60 hover:opacity-100"
                  }`}
                  title={label}
                />
              ))}
            </div>
          </div>

          <DialogFooter className="pt-2 flex gap-2">
            <Button
              data-ocid="add_edit_class.cancel_button"
              type="button"
              variant="outline"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              data-ocid="add_edit_class.submit_button"
              type="submit"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {editEntry ? "Save Changes" : "Add Class"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
