import type { ListEntity } from "@/entities/list.ts";

export type BoardEntity = {
  id: string | number;
  title: string;
  description: string;
  color: BoardColor;
  lists: ListEntity[];
};

export const BOARD_COLORS = Object.freeze([
  "blue",
  "green",
  "yellow",
  "orange",
  "red",
  "purple",
  "gray",
] as const);

export type BoardColor = (typeof BOARD_COLORS)[number];
