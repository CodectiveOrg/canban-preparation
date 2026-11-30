import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

import { arrayMove } from "@dnd-kit/sortable";

import type { BoardEntity } from "@/entities/board.ts";

export type DndState = {
  board: BoardEntity | null;
  setBoard: (board: BoardEntity | null) => void;
  moveList: (activeListId: number, overListId: number) => void;
  moveItem: (activeItemId: number, overItemId: number) => void;
  moveItemBetweenLists: (
    activeItemId: number,
    overListId: number,
    overItemId?: number,
  ) => void;
};

export const useDndStore = create<DndState>()(
  immer((set) => ({
    board: null,
    setBoard: (board) => set({ board }),
    moveList: (activeListId, overListId) =>
      set((state) => {
        const lists = state.board!.lists;

        const activeListIndex = lists.findIndex(
          (list) => list.id === activeListId,
        );
        const overListIndex = lists.findIndex((list) => list.id === overListId);

        if (activeListIndex === overListIndex) {
          return;
        }

        const activeList = lists[activeListIndex];

        lists.splice(activeListIndex, 1);
        lists.splice(overListIndex, 0, activeList);
      }),
    moveItem: (activeItemId, overItemId) =>
      set((state) => {
        const lists = state.board!.lists;

        const activeList = lists.find((list) =>
          list.items.some((item) => item.id === activeItemId),
        )!;

        const activeItemIndex = activeList.items.findIndex(
          (item) => item.id === activeItemId,
        );
        const overItemIndex = activeList.items.findIndex(
          (item) => item.id === overItemId,
        );

        if (activeItemIndex === overItemIndex || overItemIndex === -1) {
          return;
        }

        activeList.items = arrayMove(
          activeList.items,
          activeItemIndex,
          overItemIndex,
        );
      }),
    moveItemBetweenLists: (activeItemId, overListId, overItemId) =>
      set((state) => {
        const lists = state.board!.lists;

        const activeList = lists.find((list) =>
          list.items.some((item) => item.id === activeItemId),
        )!;
        const overList = lists.find((list) => list.id === overListId)!;

        if (activeList.id === overList.id) {
          return;
        }

        const activeItemIndex = activeList.items.findIndex(
          (item) => item.id === activeItemId,
        );
        const activeItem = activeList.items[activeItemIndex];

        const overItemIndex = overList.items.findIndex(
          (item) => item.id === overItemId,
        );

        const newIndex =
          overItemIndex === -1 ? overList.items.length : overItemIndex;

        overList.items.splice(newIndex, 0, activeItem);
        activeList.items.splice(activeItemIndex, 1);
      }),
  })),
);
