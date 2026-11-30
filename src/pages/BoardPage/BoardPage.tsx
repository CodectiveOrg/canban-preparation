import { type ReactNode, useCallback, useEffect } from "react";

import { useParams } from "react-router";

import { toast } from "react-toastify";

import { getBoardApi } from "@/api/board/get-board-api.ts";

import ApiError from "@/components/ApiError/ApiError.tsx";
import Board from "@/components/Board/Board.tsx";
import Loading from "@/components/Loading/Loading.tsx";

import { useApi } from "@/hooks/useApi.ts";

import NotFoundPage from "@/pages/NotFoundPage/NotFoundPage.tsx";

import DndProvider from "@/providers/DndProvider/DndProvider.tsx";

import { useDndStore } from "@/stores/dnd-store.ts";

import styles from "./BoardPage.module.css";

export default function BoardPage(): ReactNode {
  const { boardId } = useParams();

  const getBoard = useCallback(() => getBoardApi(+boardId!), [boardId]);
  const { response, isLoading, isError, error } = useApi(
    getBoard,
    "boardupdate",
  );

  const board = useDndStore((state) => state.board);
  const setBoard = useDndStore((state) => state.setBoard);

  useEffect(() => {
    setBoard(response?.result ?? null);
  }, [response, setBoard]);

  if (isLoading) {
    return <Loading />;
  }

  if (isError) {
    toast.error(error.message, { toastId: "get-all-boards-api-error" });
    return <ApiError error={error.error} message={error.message} />;
  }

  if (!response.result) {
    return <NotFoundPage />;
  }

  if (!board) {
    return <Loading />;
  }

  return (
    <DndProvider>
      <div className={styles["board-page"]}>
        <Board board={board} />
      </div>
    </DndProvider>
  );
}
