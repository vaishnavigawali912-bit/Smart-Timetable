import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { ClassEntry, ClassInput } from "../types";

interface ClassesState {
  classes: ClassEntry[];
  isLoading: boolean;
  error: string | null;
  // Optimistic CRUD (persisted locally; syncs with backend when available)
  addClass: (input: ClassInput) => void;
  updateClass: (id: bigint, input: ClassInput) => void;
  deleteClass: (id: bigint) => void;
  setClasses: (classes: ClassEntry[]) => void;
  setLoading: (v: boolean) => void;
  setError: (e: string | null) => void;
}

let nextId = BigInt(Date.now());
function genId(): bigint {
  nextId = nextId + BigInt(1);
  return nextId;
}

const SAMPLE_CLASSES: ClassEntry[] = [
  {
    id: BigInt(1),
    subject: "CS301: Algorithms & Data Structures",
    day: 0,
    startTime: "09:00",
    endTime: "10:30",
    instructor: "Prof. Joshy",
    colorIndex: 2,
  },
  {
    id: BigInt(2),
    subject: "MA202: Linear Algebra",
    day: 0,
    startTime: "11:00",
    endTime: "12:30",
    instructor: "Prof. Varnas",
    colorIndex: 1,
  },
  {
    id: BigInt(3),
    subject: "BIO101: Cell Biology",
    day: 1,
    startTime: "10:00",
    endTime: "11:30",
    instructor: "Dr. Reeves",
    colorIndex: 0,
  },
  {
    id: BigInt(4),
    subject: "HIS210: World History",
    day: 1,
    startTime: "14:00",
    endTime: "15:30",
    instructor: "Prof. Chen",
    colorIndex: 3,
  },
  {
    id: BigInt(5),
    subject: "CS301: Algorithms & Data Structures",
    day: 2,
    startTime: "09:00",
    endTime: "10:30",
    instructor: "Prof. Joshy",
    colorIndex: 2,
  },
  {
    id: BigInt(6),
    subject: "MA202: Linear Algebra",
    day: 2,
    startTime: "11:00",
    endTime: "12:30",
    instructor: "Prof. Varnas",
    colorIndex: 1,
  },
  {
    id: BigInt(7),
    subject: "BIO101: Cell Biology",
    day: 2,
    startTime: "14:00",
    endTime: "15:30",
    instructor: "Dr. Reeves",
    colorIndex: 0,
  },
  {
    id: BigInt(8),
    subject: "CS301: Algorithms & Data Structures",
    day: 3,
    startTime: "09:00",
    endTime: "10:30",
    instructor: "Prof. Joshy",
    colorIndex: 2,
  },
  {
    id: BigInt(9),
    subject: "HIS210: World History",
    day: 3,
    startTime: "13:00",
    endTime: "14:30",
    instructor: "Prof. Chen",
    colorIndex: 3,
  },
  {
    id: BigInt(10),
    subject: "CS301: Algorithms & Data Structures",
    day: 4,
    startTime: "09:00",
    endTime: "10:30",
    instructor: "Prof. Joshy",
    colorIndex: 2,
  },
  {
    id: BigInt(11),
    subject: "BIO101: Cell Biology",
    day: 4,
    startTime: "11:00",
    endTime: "12:30",
    instructor: "Dr. Reeves",
    colorIndex: 0,
  },
];

export const useClasses = create<ClassesState>()(
  persist(
    (set) => ({
      classes: SAMPLE_CLASSES,
      isLoading: false,
      error: null,

      addClass: (input) => {
        const entry: ClassEntry = { ...input, id: genId() };
        set((s) => ({ classes: [...s.classes, entry] }));
      },

      updateClass: (id, input) => {
        set((s) => ({
          classes: s.classes.map((c) => (c.id === id ? { ...input, id } : c)),
        }));
      },

      deleteClass: (id) => {
        set((s) => ({ classes: s.classes.filter((c) => c.id !== id) }));
      },

      setClasses: (classes) => set({ classes }),
      setLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error }),
    }),
    {
      name: "smart-timetable-classes",
      storage: createJSONStorage(() => localStorage, {
        replacer: (_key, value) =>
          typeof value === "bigint" ? `__bigint__${value.toString()}` : value,
        reviver: (_key, value) => {
          if (typeof value === "string" && value.startsWith("__bigint__")) {
            return BigInt(value.replace("__bigint__", ""));
          }
          return value;
        },
      }),
    },
  ),
);
