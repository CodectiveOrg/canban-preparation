import { type ReactNode } from "react";

import BoardLists from "@/components/Board/components/BoardLists/BoardLists.tsx";
import BoardToolbar from "@/components/Board/components/BoardToolbar/BoardToolbar.tsx";

import type { BoardEntity } from "@/entities/board.ts";

import styles from "./Board.module.css";

type Props = {
  board: BoardEntity;
};

export default function Board({ board }: Props): ReactNode {
  return (
    <div className={styles.board}>
      <BoardToolbar board={board} />
      <BoardLists lists={board.lists} />
    </div>
  );
}
