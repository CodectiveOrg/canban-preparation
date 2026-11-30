import type { KanbanStateCreator } from "@/stores/kanban-store.ts";
import { withBoard } from "@/stores/utils/kanban-utils.ts";

import type { ListEntity } from "@/entities/list.ts";

export type ListsSlice = {
  createList: (
    boardId: number | undefined,
    list: Omit<ListEntity, "id" | "items">,
  ) => void;
  editList: (
    boardId: number | undefined,
    listIndex: number,
    list: Partial<ListEntity>,
  ) => void;
  removeList: (boardId: number | undefined, listIndex: number) => void;
  moveList: (
    boardId: number | undefined,
    activeListIndex: number,
    overListIndex: number,
  ) => void;
};

export const createListsSlice: KanbanStateCreator<ListsSlice> = (set) => ({
  createList: (boardId, list) =>
    set((state) =>
      withBoard(state, boardId, (board) => {
        const id =
          board.lists.reduce((max, list) => Math.max(max, list.id), 0) + 1;
        board.lists.push({ id, items: [], ...list });
      }),
    ),
  editList: (boardId, listIndex, list) =>
    set((state) =>
      withBoard(state, boardId, (board) => {
        board.lists[listIndex] = { ...board.lists[listIndex], ...list };
      }),
    ),
  removeList: (boardId, listIndex) =>
    set((state) =>
      withBoard(state, boardId, (board) => {
        board.lists.splice(listIndex, 1);
      }),
    ),
  moveList: (boardId, activeListIndex, overListIndex) =>
    set((state) =>
      withBoard(state, boardId, (board) => {
        if (activeListIndex === overListIndex) {
          return;
        }

        const activeList = board.lists[activeListIndex];

        board.lists.splice(activeListIndex, 1);
        board.lists.splice(overListIndex, 0, activeList);
      }),
    ),
});
