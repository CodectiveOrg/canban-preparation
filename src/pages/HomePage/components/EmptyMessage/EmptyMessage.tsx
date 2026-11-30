import type { ReactNode } from "react";

import { seedBoardApi } from "@/api/board/seed-board-api.ts";

import Button from "@/components/Button/Button.tsx";

import BoardModal from "@/modals/BoardModal/BoardModal.tsx";

import { useModalStore } from "@/stores/modal-store.ts";

import { mutateWithToast } from "@/utils/mutate-utils.ts";

import styles from "./EmptyMessage.module.css";

export default function EmptyMessage(): ReactNode {
  const showModal = useModalStore((state) => state.showModal);

  const handleCreateButtonClick = (): void => {
    showModal(() => <BoardModal />);
  };

  const handleSampleButtonClick = (): void => {
    mutateWithToast(seedBoardApi).then();
  };

  return (
    <div className={styles["empty-message"]}>
      <div className={styles.heading}>
        <h2>No Boards!</h2>
        <p>
          You don't have any boards yet.
          <br />
          Create one or start with samples.
        </p>
      </div>
      <div className={styles.actions}>
        <Button color="primary" onClick={handleCreateButtonClick}>
          Create a New Board
        </Button>
        <Button variant="outlined" onClick={handleSampleButtonClick}>
          Use Sample Boards
        </Button>
      </div>
    </div>
  );
}
