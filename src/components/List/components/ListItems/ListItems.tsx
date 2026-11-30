import type { ReactNode } from "react";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext } from "@dnd-kit/sortable";

import ListItem from "@/components/ListItem/ListItem.tsx";

import type { ListEntity } from "@/entities/list.ts";

import styles from "./ListItems.module.css";

type Props = {
  presentational?: boolean;
  listIndex: number;
  list: ListEntity;
};

export default function ListItems({
  presentational,
  listIndex,
  list,
}: Props): ReactNode {
  const { setNodeRef } = useDroppable({
    id: list.id,
    data: { isList: true, listIndex, list },
  });

  return (
    <SortableContext
      id={String(list.id)}
      items={list.items.map((item) => item.id)}
    >
      <ul ref={setNodeRef} className={styles["list-items"]}>
        {list.items.map((item, itemIndex) => (
          <li key={item.id}>
            <ListItem
              presentational={presentational}
              listIndex={listIndex}
              listId={list.id}
              itemIndex={itemIndex}
              item={item}
            />
          </li>
        ))}
      </ul>
    </SortableContext>
  );
}
