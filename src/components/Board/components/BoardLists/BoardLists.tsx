import { type ReactNode } from "react";

import { SortableContext } from "@dnd-kit/sortable";

import List from "@/components/List/List.tsx";

import type { ListEntity } from "@/entities/list.ts";

import styles from "./BoardLists.module.css";

type Props = {
  lists: ListEntity[];
};

export default function BoardLists({ lists }: Props): ReactNode {
  return (
    <SortableContext
      id="board"
      items={lists.map((list) => `list-${list.id}`)}
    >
      <ul className={styles["board-lists"]}>
        {lists.map((list) => (
          <li key={list.id}>
            <List listId={list.id} list={list} />
          </li>
        ))}
      </ul>
    </SortableContext>
  );
}
