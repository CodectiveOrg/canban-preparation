import { type ReactNode } from "react";

import { toast } from "react-toastify";

import { getAllBoardsApi } from "@/api/board/get-all-boards-api.ts";

import ApiError from "@/components/ApiError/ApiError.tsx";
import BoardCard from "@/components/BoardCard/BoardCard.tsx";
import Button from "@/components/Button/Button.tsx";
import Loading from "@/components/Loading/Loading.tsx";

import { useApi } from "@/hooks/useApi.ts";

import BoardModal from "@/modals/BoardModal/BoardModal.tsx";

import EmptyMessage from "@/pages/HomePage/components/EmptyMessage/EmptyMessage.tsx";

import { useModalStore } from "@/stores/modal-store.ts";

import styles from "./HomePage.module.css";

export default function HomePage(): ReactNode {
  const { response, isLoading, isError, error } = useApi(
    getAllBoardsApi,
    "boardupdate",
  );

  const showModal = useModalStore((state) => state.showModal);

  const handleCreateButtonClick = (): void => {
    showModal(() => <BoardModal />);
  };

  if (isLoading) {
    return <Loading />;
  }

  if (isError) {
    toast.error(error.message, { toastId: "get-all-boards-api-error" });
    return <ApiError error={error.error} message={error.message} />;
  }

  if (response.result.length === 0) {
    return <EmptyMessage />;
  }

  return (
    <div className={styles["home-page"]}>
      <div className={styles.header}>
        <h1>Boards</h1>
        <Button color="primary" onClick={handleCreateButtonClick}>
          Create
        </Button>
      </div>
      <ul className={styles.boards}>
        {response.result.map((board) => (
          <li key={board.id}>
            <BoardCard board={board} />
          </li>
        ))}
      </ul>
    </div>
  );
}
