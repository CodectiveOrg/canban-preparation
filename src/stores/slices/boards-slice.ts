import { boardsData } from "@/data/boards-data.ts";

import type { KanbanStateCreator } from "@/stores/kanban-store.ts";
import { withBoardIndex } from "@/stores/utils/kanban-utils.ts";

import type { BoardEntity } from "@/entities/board.ts";

export type BoardsSlice = {
  boards: BoardEntity[];
  createBoard: (board: Omit<BoardEntity, "id" | "lists">) => void;
  editBoard: (
    boardId: number | undefined,
    board: Partial<BoardEntity>,
  ) => void;
  removeBoard: (boardId: number | undefined) => void;
};

export const createBoardsSlice: KanbanStateCreator<BoardsSlice> = (set) => ({
  boards: boardsData,
  createBoard: (board) =>
    set((state) => {
      const id =
        state.boards.reduce((max, board) => Math.max(max, board.id), 0) + 1;
      state.boards.push({ id, lists: [], ...board });
    }),
  editBoard: (boardId, board) =>
    set((state) =>
      withBoardIndex(state, boardId, (boardIndex) => {
        state.boards[boardIndex] = { ...state.boards[boardIndex], ...board };
      }),
    ),
  removeBoard: (boardId) =>
    set((state) =>
      withBoardIndex(state, boardId, (boardIndex) => {
        state.boards.splice(boardIndex, 1);
      }),
    ),
});
