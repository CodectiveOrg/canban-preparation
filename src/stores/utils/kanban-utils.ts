import type { WritableDraft } from "immer";

import type { KanbanState } from "@/stores/kanban-store.ts";

import type { BoardEntity } from "@/entities/board.ts";

export function withBoardIndex(
  state: WritableDraft<KanbanState>,
  boardId: string | number | undefined,
  callback: (boardIndex: number) => void,
): void {
  const boardIndex = state.boards.findIndex((board) => board.id === boardId);

  if (boardIndex === -1) {
    return;
  }

  callback(boardIndex);
}

export function withBoard(
  state: WritableDraft<KanbanState>,
  boardId: string | number | undefined,
  callback: (board: BoardEntity) => void,
): void {
  withBoardIndex(state, boardId, (boardIndex) => {
    callback(state.boards[boardIndex]);
  });
}
