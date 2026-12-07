/** Tiny event bus between the full-screen panel controller and the rest of the UI (header, etc.). */

export const SECTION_CHANGE_EVENT = "gef:section-change";

export type SectionChangeDetail = { index: number; id: string };
