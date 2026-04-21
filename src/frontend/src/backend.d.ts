import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ClassInput {
    day: bigint;
    startTime: TimeString;
    subject: string;
    endTime: TimeString;
    instructor: string;
    colorIndex: bigint;
}
export type TimeString = string;
export interface ClassEntry {
    id: ClassId;
    day: bigint;
    startTime: TimeString;
    subject: string;
    endTime: TimeString;
    instructor: string;
    colorIndex: bigint;
}
export type DeleteResult = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: string;
};
export type ClassId = bigint;
export type UpdateResult = {
    __kind__: "ok";
    ok: ClassEntry;
} | {
    __kind__: "err";
    err: string;
};
export type AddResult = {
    __kind__: "ok";
    ok: ClassEntry;
} | {
    __kind__: "err";
    err: string;
};
export interface backendInterface {
    addClassEntry(input: ClassInput): Promise<AddResult>;
    deleteClassEntry(id: ClassId): Promise<DeleteResult>;
    getClasses(): Promise<Array<ClassEntry>>;
    updateClassEntry(id: ClassId, input: ClassInput): Promise<UpdateResult>;
}
