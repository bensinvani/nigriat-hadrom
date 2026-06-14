import { create } from "zustand";

type PreloadState = {
  /** Per-asset-group load progress 0..1, keyed by name. */
  groups: Record<string, number>;
  report: (name: string, progress: number) => void;
};

/** Drives the branded loader with REAL progress (never a fake spinner). */
export const usePreload = create<PreloadState>((set) => ({
  groups: {},
  report: (name, progress) =>
    set((s) =>
      s.groups[name] === progress
        ? s
        : { groups: { ...s.groups, [name]: progress } }
    ),
}));

export function overallProgress(groups: Record<string, number>): number {
  const values = Object.values(groups);
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}
