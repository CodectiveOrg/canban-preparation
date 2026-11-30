import type { ItemEntity } from "@/entities/item.ts";
import type { ListEntity } from "@/entities/list.ts";

type ListDraggableData = {
  isList: true;
  listId: number;
  list: ListEntity;
};

type ListItemDraggableData = {
  isList: false;
  listId: number;
  itemId: number;
  item: ItemEntity;
};

export type DraggableData = ListDraggableData | ListItemDraggableData;
