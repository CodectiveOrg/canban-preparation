import type { ItemEntity } from "@/entities/item.ts";

export type ListEntity = {
  id: string | number;
  title: string;
  description?: string;
  items: ItemEntity[];
};
