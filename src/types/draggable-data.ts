import type { ItemEntity } from "@/entities/item.ts";
import type { ListEntity } from "@/entities/list.ts";

type ListDraggableData = {
  isList: true;
  listIndex: number;
  list: ListEntity;
};

type ListItemDraggableData = {
  isList: false;
  listIndex: number;
  listId: number;
  itemIndex: number;
  item: ItemEntity;
};

export type DraggableData = ListDraggableData | ListItemDraggableData;
