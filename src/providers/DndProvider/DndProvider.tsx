import { type PropsWithChildren, type ReactNode, useState } from "react";

import {
  DndContext,
  type DragEndEvent,
  type DragOverEvent,
  DragOverlay,
  type DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";

import { moveItemApi } from "@/api/item/move-item-api.ts";
import { moveListApi } from "@/api/list/move-list-api.ts";

import List from "@/components/List/List.tsx";
import ListItem from "@/components/ListItem/ListItem.tsx";

import { detectCollision } from "@/providers/DndProvider/utils/collision-detection.ts";

import { useDndStore } from "@/stores/dnd-store.ts";

import type { DraggableData } from "@/types/draggable-data.ts";

type Props = PropsWithChildren;

export default function DndProvider({ children }: Props): ReactNode {
  const moveList = useDndStore((state) => state.moveList);
  const moveItem = useDndStore((state) => state.moveItem);
  const moveItemBetweenLists = useDndStore(
    (state) => state.moveItemBetweenLists,
  );

  const sensors = useSensors(useSensor(PointerSensor));

  const [activeData, setActiveData] = useState<DraggableData | null>(null);

  const handleDragStart = (e: DragStartEvent): void => {
    setActiveData(e.active.data.current as DraggableData);
  };

  const handleDragOver = (e: DragOverEvent): void => {
    if (!e.over || e.active.data.current!.isList) {
      return;
    }

    moveItemBetweenLists(
      e.active.data.current!.itemId,
      e.over.data.current!.listId,
      e.over.data.current!.itemId,
    );
  };

  const handleDragEnd = (e: DragEndEvent): void => {
    setActiveData(null);

    if (!e.over) {
      return;
    }

    if (e.active.data.current!.isList) {
      moveList(e.active.data.current!.listId, e.over.data.current!.listId);

      moveListApi(e.active.data.current!.listId, {
        overId: e.over.data.current!.listId,
      }).then();
    } else {
      moveItem(e.active.data.current!.itemId, e.over.data.current!.itemId);

      moveItemApi(
        e.active.data.current!.itemId,
        e.over.data.current!.isList
          ? { overListId: e.over.data.current!.listId }
          : { overItemId: e.over.data.current!.itemId },
      ).then();
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={detectCollision}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      {children}
      <DragOverlay>
        {activeData &&
          (activeData.isList ? (
            <List
              presentational
              listId={activeData.listId}
              list={activeData.list}
            />
          ) : (
            <ListItem
              presentational
              listId={activeData.listId}
              itemId={activeData.itemId}
              item={activeData.item}
            />
          ))}
      </DragOverlay>
    </DndContext>
  );
}
