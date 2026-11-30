import type { ReactNode } from "react";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext } from "@dnd-kit/sortable";

import ListItem from "@/components/ListItem/ListItem.tsx";

import type { ListEntity } from "@/entities/list.ts";

import styles from "./ListItems.module.css";

type Props = {
  presentational?: boolean;
  listId: number;
  list: ListEntity;
};

export default function ListItems({
  presentational,
  listId,
  list,
}: Props): ReactNode {
  const { setNodeRef } = useDroppable({
    id: `list-${list.id}`,
    data: { isList: true, listId, list },
  });

  return (
    <SortableContext
      id={list.id + ""}
      items={list.items.map((item) => `item-${item.id}`)}
    >
      <ul ref={setNodeRef} className={styles["list-items"]}>
        {list.items.map((item) => (
          <li key={item.id}>
            <ListItem
              presentational={presentational}
              listId={listId}
              itemId={item.id}
              item={item}
            />
          </li>
        ))}
      </ul>
    </SortableContext>
  );
}
